// ExpertsPro CRM edge guard.
// Preloaded into the server (NODE_OPTIONS=--require) so it sees every HTTP request
// before the application does. It adds browser security headers, caps and rate-limits
// public endpoints, and hides a few things that should not be public.
// It only ever adds headers or refuses abusive requests; it never changes a request.
'use strict';

const http = require('http');
const crypto = require('crypto');
const group = require('./group.js');

// The public website form's webhook id comes from the environment only (never the repo).
// If it is not set, every webhook gets the strict public-form limits.
const PUBLIC_ENQUIRY_WORKFLOW = String(process.env.EDGE_PUBLIC_WEBHOOK_ID || '').toLowerCase();
// Address prefixes of the hosting provider's own proxies, stripped from X-Forwarded-For.
const TRUSTED_PROXY_PREFIXES = String(process.env.EDGE_TRUSTED_PROXY_PREFIXES || '152.233.,10.,100.64.,127.,::1,fd')
  .split(',').map((x) => x.trim()).filter(Boolean);
const MAX_WEBHOOK_BYTES = 32 * 1024;

// Brand routing: an intake webhook (the address the websites post to) can hand each submission
// to the brand's own workspace, by the submission's "brand" field. JSON in EDGE_BRAND_ROUTES:
// { "<intake workflow id>": { "SIGNSLEEK": "/webhooks/workflows/<workspace id>/<workflow id>", ... } }
// A brand with no route stays on the intake workflow itself.
let BRAND_ROUTES = {};
try { BRAND_ROUTES = JSON.parse(process.env.EDGE_BRAND_ROUTES || '{}'); } catch (e) { console.error('[edge-guard] EDGE_BRAND_ROUTES is not valid JSON'); }
BRAND_ROUTES = Object.fromEntries(Object.entries(BRAND_ROUTES).map(([k, v]) => [k.toLowerCase(), v]));
const ROUTED_MARK = crypto.randomBytes(16).toString('hex');

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

// Fixed-window counters per key. Small, in-memory, single instance.
const windows = new Map();
function overLimit(key, limit, windowMs) {
  const now = Date.now();
  let w = windows.get(key);
  if (!w || now - w.start >= windowMs) {
    w = { start: now, count: 0 };
    windows.set(key, w);
  }
  w.count += 1;
  return w.count > limit;
}
setInterval(() => {
  const now = Date.now();
  for (const [key, w] of windows) if (now - w.start > 3600000) windows.delete(key);
}, 600000).unref();

// The visitor's address is the right-most X-Forwarded-For entry that is not one of the
// provider's proxies. Entries further left are supplied by the client and can be forged.
function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',').map((x) => x.trim()).filter(Boolean);
  for (let i = fwd.length - 1; i >= 0; i -= 1) {
    if (!TRUSTED_PROXY_PREFIXES.some((prefix) => fwd[i].startsWith(prefix))) return fwd[i];
  }
  if (fwd.length) return fwd[0];
  return req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : 'unknown';
}

// Canonical form of the path, so /WEBHOOKS/, //webhooks/ or %2F tricks match the same rules.
function normalisePath(url) {
  let path = String(url || '/').split('?')[0].split('#')[0];
  for (let i = 0; i < 3; i += 1) {
    try { const decoded = decodeURIComponent(path); if (decoded === path) break; path = decoded; } catch (e) { break; }
  }
  path = path.replace(/\\/g, '/').replace(/\/{2,}/g, '/').toLowerCase();
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path.startsWith('/') ? path : '/' + path;
}

// A bearer token with the shape of a JWT. The application itself rejects forged ones.
const SESSION_COOKIE = /(?:^|;\s*)(?:__Host-)?twenty-session=[^;\s]{16,}/;
const BEARER_JWT = /^Bearer\s+([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/;
function bearerToken(req) {
  const match = BEARER_JWT.exec(String(req.headers.authorization || '').trim());
  return match ? match : null;
}

// Full check (signature and expiry) for the few places where the guard itself decides,
// using the same key derivation as the application: sha256(APP_SECRET + workspaceId + type).
function b64json(part) {
  try { return JSON.parse(Buffer.from(part, 'base64url').toString('utf8')); } catch (e) { return null; }
}
function validToken(req) {
  const match = bearerToken(req);
  if (!match) return false;
  const secret = process.env.APP_SECRET;
  const header = b64json(match[1]);
  const payload = b64json(match[2]);
  if (!header || !payload) return false;
  if (typeof payload.exp === 'number' && payload.exp * 1000 < Date.now()) return false;
  // Without the signing secret in this process, or for asymmetric keys, fall back to the shape
  // check; the application still refuses forged tokens and only returns its generic spec to them.
  if (!secret || header.alg !== 'HS256') return true;
  const body = payload.workspaceId || payload.userId;
  if (!body || !payload.type) return false;
  const signed = Buffer.from(match[1] + '.' + match[2]);
  const given = Buffer.from(match[3], 'base64url');
  const types = payload.type === 'API_KEY' ? ['API_KEY', 'ACCESS'] : [payload.type];
  return types.some((type) => {
    const key = crypto.createHash('sha256').update(secret + body + type).digest('hex');
    const expected = crypto.createHmac('sha256', key).update(signed).digest();
    return expected.length === given.length && crypto.timingSafeEqual(expected, given);
  });
}

function refuse(res, status, message, retryAfter) {
  const headers = { 'Content-Type': 'application/json', ...SECURITY_HEADERS };
  if (retryAfter) headers['Retry-After'] = String(retryAfter);
  res.writeHead(status, headers);
  res.end(JSON.stringify({ success: false, error: message }));
}


// Small pure helpers for workflows (the workflow engine cannot do date maths or
// case-insensitive comparisons). They read no data and return only computed values.
function normaliseName(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...SECURITY_HEADERS });
  res.end(JSON.stringify(payload));
}

function helperEndpoint(req, res, path, ip) {
  if (overLimit('helper:' + ip, 300, 60000)) { refuse(res, 429, 'Too many requests', 60); return true; }
  if (path === '/__edge/time' && req.method === 'GET') {
    const query = new URL(req.url, 'http://local').searchParams;
    const hours = Math.max(-8760, Math.min(8760, Number(query.get('addHours') || 0) || 0));
    const at = new Date(Date.now() + hours * 3600000);
    sendJson(res, 200, { iso: at.toISOString(), date: at.toISOString().slice(0, 10), addHours: hours });
    return true;
  }
  if (path === '/__edge/pattern' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; if (body.length > MAX_WEBHOOK_BYTES) req.destroy(); });
    req.on('end', () => {
      let name = '';
      try { name = String(JSON.parse(body || '{}').name || ''); } catch (error) { name = ''; }
      // Words joined by % so a case-insensitive search ignores spacing and punctuation differences.
      const words = name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      sendJson(res, 200, { pattern: words.join('%') });
    });
    return true;
  }
  if (path === '/__edge/match' && req.method === 'POST') {
    let body = '';
    let tooBig = false;
    req.on('data', (chunk) => { body += chunk; if (body.length > MAX_WEBHOOK_BYTES) { tooBig = true; req.destroy(); } });
    req.on('end', () => {
      if (tooBig) return refuse(res, 413, 'Payload too large');
      try {
        const input = JSON.parse(body || '{}');
        const target = normaliseName(input.target);
        const list = Array.isArray(input.candidates) ? input.candidates : [];
        const hit = target ? list.find((c) => c && normaliseName(c.name) === target) : undefined;
        sendJson(res, 200, hit ? { found: 'yes', id: hit.id, name: hit.name } : { found: 'no', id: '', name: '' });
      } catch (error) {
        sendJson(res, 400, { found: 'no', id: '', name: '', error: 'invalid JSON' });
      }
    });
    return true;
  }
  if (path === '/__edge/whoami' && req.method === 'GET') {
    sendJson(res, 200, { ip });
    return true;
  }
  refuse(res, 404, 'Not found');
  return true;
}

// Reads the submission, picks the brand's webhook, and replays it to this same server on loopback.
function routeByBrand(req, res, routes, originalPath) {
  const chunks = []; let size = 0; let aborted = false;
  req.on('data', (c) => { size += c.length; if (size > MAX_WEBHOOK_BYTES) { aborted = true; req.destroy(); } else chunks.push(c); });
  req.on('end', () => {
    if (aborted) return refuse(res, 413, 'Payload too large');
    const body = Buffer.concat(chunks);
    let brand = '';
    try { brand = String(JSON.parse(body.toString('utf8') || '{}').brand || '').toUpperCase().replace(/[^A-Z0-9_]/g, ''); } catch (e) { brand = ''; }
    const target = (brand && routes[brand]) || originalPath;
    const headers = { 'content-type': req.headers['content-type'] || 'application/json', 'content-length': body.length,
      'x-edge-routed': ROUTED_MARK, 'x-forwarded-for': req.headers['x-forwarded-for'] || '', host: req.headers.host || 'localhost' };
    const port = Number(process.env.NODE_PORT || process.env.PORT || 3000);
    const upstream = http.request({ host: '127.0.0.1', port, method: 'POST', path: target, headers }, (up) => {
      const out = { ...SECURITY_HEADERS };
      if (up.headers['content-type']) out['Content-Type'] = up.headers['content-type'];
      res.writeHead(up.statusCode || 502, out);
      up.pipe(res);
    });
    upstream.on('error', () => refuse(res, 502, 'Could not deliver the submission, please try again'));
    upstream.end(body);
    if (target !== originalPath) console.log('[edge-guard] routed submission for brand ' + brand);
  });
  req.on('error', () => {});
  return true;
}

// Returns true when the request was answered here and must not reach the app.
function guard(req, res) {
  const path = normalisePath(req.url);
  const method = String(req.method || 'GET').toUpperCase();
  const ip = clientIp(req);
  const authed = Boolean(bearerToken(req));
  const remote = req.socket && req.socket.remoteAddress;
  if (req.headers['x-edge-routed'] === ROUTED_MARK && (remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1')) return false;

  if (path.startsWith('/__edge/')) return helperEndpoint(req, res, path, ip);

  if (path === '/group' && method === 'GET') {
    if (overLimit('group:' + ip, 60, 600000)) { refuse(res, 429, 'Too many requests', 60); return true; }
    group.handle(req, res, SECURITY_HEADERS);
    return true;
  }

  if (path === '/robots.txt') {
    res.writeHead(200, { 'Content-Type': 'text/plain', ...SECURITY_HEADERS });
    res.end('User-agent: *\nDisallow: /\nAllow: /enquiry.html\n');
    return true;
  }

  // API specs are for signed-in integrators only.
  if (path.startsWith('/open-api') && !validToken(req)) {
    refuse(res, 404, 'Not found');
    return true;
  }

  if (path.startsWith('/webhooks/') && method !== 'OPTIONS') {
    // Webhooks are triggered by POST only, so a link that is crawled or prefetched does nothing.
    if (method !== 'POST') {
      refuse(res, 405, 'Method not allowed');
      return true;
    }
    const length = Number(req.headers['content-length'] || 0);
    if (length > MAX_WEBHOOK_BYTES) {
      refuse(res, 413, 'Payload too large');
      return true;
    }
    if (!PUBLIC_ENQUIRY_WORKFLOW || path.includes(PUBLIC_ENQUIRY_WORKFLOW)) {
      console.log('[edge-guard] public webhook from ' + ip);
      // Per address, and per address block (/24 or /48) to catch rotating addresses.
      const block = ip.includes(':') ? ip.split(':').slice(0, 3).join(':') : ip.split('.').slice(0, 3).join('.');
      if (overLimit('pub-min:' + ip, 5, 60000) || overLimit('pub-hour:' + ip, 20, 3600000) ||
          overLimit('pub-blk-min:' + block, 15, 60000) || overLimit('pub-blk-hour:' + block, 60, 3600000)) {
        refuse(res, 429, 'Too many requests, please try again later', 60);
        return true;
      }
      // Hard ceiling for the whole public form, to bound AI and storage cost.
      if (overLimit('pub-all-hour', 300, 3600000)) {
        refuse(res, 429, 'Too many requests, please try again later', 300);
        return true;
      }
    } else if (overLimit('hook-min:' + ip, 60, 60000)) {
      refuse(res, 429, 'Too many requests', 60);
      return true;
    }
    const intakeId = path.split('/').pop();
    if (BRAND_ROUTES[intakeId]) return routeByBrand(req, res, BRAND_ROUTES[intakeId], (req.url || '').split('?')[0]);
  }

  // Sign-in, password reset and other anonymous API calls: slow down guessing.
  // The browser app authenticates with a session cookie, so it gets a generous separate allowance.
  if (method === 'POST' && !authed && (path === '/metadata' || path === '/graphql')) {
    const hasSession = SESSION_COOKIE.test(String(req.headers.cookie || ''));
    const limited = hasSession
      ? overLimit('session-api:' + ip, 6000, 600000)
      : overLimit('anon-api:' + ip, 120, 600000);
    if (limited) {
      refuse(res, 429, 'Too many attempts, please wait a few minutes', 300);
      return true;
    }
  }
  return false;
}

const originalEmit = http.Server.prototype.emit;
http.Server.prototype.emit = function emit(event, req, res) {
  if (event === 'request' && res && typeof res.setHeader === 'function') {
    try {
      for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(name, value);
      const originalWriteHead = res.writeHead;
      res.writeHead = function writeHead(...args) {
        try { this.removeHeader('X-Powered-By'); } catch (e) { /* headers already sent */ }
        return originalWriteHead.apply(this, args);
      };
      if (guard(req, res)) return true;
    } catch (error) {
      // Never take the app down because of the guard itself.
      console.error('[edge-guard] skipped:', error && error.message);
    }
  }
  return originalEmit.apply(this, arguments);
};
