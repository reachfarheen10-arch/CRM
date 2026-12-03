// ExpertsPro CRM edge guard.
// Preloaded into the server (NODE_OPTIONS=--require) so it sees every HTTP request
// before the application does. It adds browser security headers, caps and rate-limits
// public endpoints, and hides a few things that should not be public.
// It only ever adds headers or refuses abusive requests; it never changes a request.
'use strict';

const http = require('http');

const PUBLIC_ENQUIRY_WORKFLOW = process.env.EDGE_PUBLIC_WEBHOOK_ID || '2828903f-4403-4098-a748-81ac53627eb9';
const MAX_WEBHOOK_BYTES = 32 * 1024;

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

function clientIp(req) {
  const real = req.headers['x-real-ip'];
  if (real) return String(real).trim();
  const fwd = req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : 'unknown';
}

function refuse(res, status, message, retryAfter) {
  const headers = { 'Content-Type': 'application/json', ...SECURITY_HEADERS };
  if (retryAfter) headers['Retry-After'] = String(retryAfter);
  res.writeHead(status, headers);
  res.end(JSON.stringify({ success: false, error: message }));
}

// Returns true when the request was answered here and must not reach the app.
function guard(req, res) {
  const url = req.url || '/';
  const path = url.split('?')[0];
  const method = req.method || 'GET';
  const ip = clientIp(req);
  const authed = Boolean(req.headers.authorization);

  if (path === '/robots.txt') {
    res.writeHead(200, { 'Content-Type': 'text/plain', ...SECURITY_HEADERS });
    res.end('User-agent: *\nDisallow: /\nAllow: /enquiry.html\n');
    return true;
  }

  // API specs are for signed-in integrators only.
  if (path.startsWith('/open-api') && !authed) {
    refuse(res, 404, 'Not found');
    return true;
  }

  if (path.startsWith('/webhooks/') && method !== 'OPTIONS') {
    const length = Number(req.headers['content-length'] || 0);
    if (length > MAX_WEBHOOK_BYTES) {
      refuse(res, 413, 'Payload too large');
      return true;
    }
    if (path.includes(PUBLIC_ENQUIRY_WORKFLOW)) {
      console.log('[edge-guard] public enquiry from ' + ip + ' (x-real-ip=' + (req.headers['x-real-ip'] || '-') + ', xff=' + (req.headers['x-forwarded-for'] || '-') + ')');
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
  }

  // Sign-in, password reset and other anonymous API calls: slow down guessing.
  if (method === 'POST' && !authed && (path === '/metadata' || path === '/graphql')) {
    if (overLimit('anon-api:' + ip, 120, 600000)) {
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
