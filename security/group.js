// Leadership Group view: one page that adds up every brand workspace.
// Served at /group by the edge guard. Only signed-in users whose role is Leadership or Admin
// in the workspace they are browsing can open it. Brand data is read with read-only API keys
// listed in EDGE_GROUP_WORKSPACES (JSON array of { brand, subdomain, key }).
'use strict';

const http = require('http');

let WORKSPACES = [];
try { WORKSPACES = JSON.parse(process.env.EDGE_GROUP_WORKSPACES || '[]'); } catch (e) { console.error('[group] EDGE_GROUP_WORKSPACES is not valid JSON'); }
const BASE_DOMAIN = process.env.EDGE_GROUP_BASE_DOMAIN || '';
const ALLOWED_ROLES = ['Leadership', 'Admin'];
const CACHE_MS = 60000;
let cache = { at: 0, data: null };

function port() { return Number(process.env.NODE_PORT || process.env.PORT || 3000); }

function post(path, body, headers) {
  return new Promise((resolve) => {
    const data = Buffer.from(JSON.stringify(body));
    const req = http.request({ host: '127.0.0.1', port: port(), method: 'POST', path,
      headers: { 'content-type': 'application/json', 'content-length': data.length, ...headers } }, (res) => {
      const chunks = []; res.on('data', (c) => chunks.push(c));
      res.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch (e) { resolve({ errors: [{ message: 'bad response' }] }); } });
    });
    req.on('error', () => resolve({ errors: [{ message: 'unreachable' }] }));
    req.setTimeout(20000, () => { req.destroy(); });
    req.end(data);
  });
}

// Asks the app who the visitor is, using their own session, and checks their role.
async function isAllowed(req) {
  const cookie = String(req.headers.cookie || '');
  if (!/twenty-session=/.test(cookie)) return false;
  const host = req.headers.host || '';
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0];
  const headers = { cookie, 'x-twenty-session-cookie': '1', host, origin: `${proto}://${host}` };
  const me = await post('/metadata', { query: 'query{ currentUser{ email } }' }, headers);
  const email = me && me.data && me.data.currentUser && me.data.currentUser.email;
  if (!email) return false;
  const roles = await post('/metadata', { query: 'query{ getRoles{ label workspaceMembers{ userEmail } } }' }, headers);
  const list = (roles && roles.data && roles.data.getRoles) || [];
  return list.some((r) => ALLOWED_ROLES.includes(r.label) && (r.workspaceMembers || []).some((m) => String(m.userEmail).toLowerCase() === email.toLowerCase()));
}

const LEADS_Q = `query{ leads(first:200, orderBy:[{createdAt:DescNullsLast}]){ totalCount edges{ node{ id name status source brand companyName createdAt } } } }`;
const OPPS_Q = `query{ opportunities(first:200){ totalCount edges{ node{ id name stage amount{ amountMicros currencyCode } } } } }`;

async function collect() {
  if (cache.data && Date.now() - cache.at < CACHE_MS) return cache.data;
  const brands = await Promise.all(WORKSPACES.map(async (w) => {
    const auth = { authorization: 'Bearer ' + w.key };
    const [l, o] = await Promise.all([post('/graphql', { query: LEADS_Q }, auth), post('/graphql', { query: OPPS_Q }, auth)]);
    const ok = l.data && o.data;
    return {
      brand: w.brand, subdomain: w.subdomain, ok,
      leadsTotal: ok ? l.data.leads.totalCount : 0,
      leads: ok ? l.data.leads.edges.map((e) => e.node) : [],
      oppsTotal: ok ? o.data.opportunities.totalCount : 0,
      opps: ok ? o.data.opportunities.edges.map((e) => e.node) : [],
    };
  }));
  cache = { at: Date.now(), data: brands };
  return brands;
}

function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function label(v) { return String(v || '—').toLowerCase().replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase()); }
function money(micros, currency) {
  const n = (micros || 0) / 1e6;
  const cur = currency || 'INR';
  try { return new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(n); } catch (e) { return Math.round(n).toLocaleString('en-IN'); }
}
function recordUrl(sub, obj, id) { return BASE_DOMAIN ? `https://${sub}.${BASE_DOMAIN}/object/${obj}/${id}` : `/object/${obj}/${id}`; }

function render(brands) {
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const open = (o) => !['WON', 'LOST'].includes(o.stage);
  const rows = brands.map((b) => {
    const newLeads = b.leads.filter((l) => l.status === 'NEW').length;
    const month = b.leads.filter((l) => new Date(l.createdAt) >= monthStart).length;
    const openOpps = b.opps.filter(open);
    const pipe = openOpps.reduce((s, o) => s + ((o.amount && o.amount.amountMicros) || 0), 0);
    const won = b.opps.filter((o) => o.stage === 'WON');
    const wonVal = won.reduce((s, o) => s + ((o.amount && o.amount.amountMicros) || 0), 0);
    const cur = (b.opps.find((o) => o.amount && o.amount.currencyCode) || {}).amount;
    return { b, newLeads, month, openCount: openOpps.length, pipe, wonCount: won.length, wonVal, cur: cur && cur.currencyCode };
  });
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const statuses = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'DISQUALIFIED'];
  const recent = brands.flatMap((b) => b.leads.map((l) => ({ ...l, sub: b.subdomain, brandName: b.brand })))
    .sort((a, c) => new Date(c.createdAt) - new Date(a.createdAt)).slice(0, 40);
  const fail = brands.filter((b) => !b.ok).map((b) => esc(b.brand));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Group view · ExpertsPro CRM</title><meta name="robots" content="noindex">
<style>
:root{color-scheme:light dark;--bg:#fff;--ink:#16181d;--muted:#667085;--rule:#e6e8ec;--accent:#0075ff;--soft:#f5f8ff}
@media(prefers-color-scheme:dark){:root{--bg:#121417;--ink:#eef0f3;--muted:#9aa3af;--rule:#2a2f36;--soft:#18202c}}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 Inter,system-ui,sans-serif}
.wrap{max-width:1200px;margin:0 auto;padding:28px max(4vw,16px) 48px}h1{font-size:30px;margin:0 0 4px;letter-spacing:-.02em}
.sub{color:var(--muted);margin:0 0 24px}.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:28px}
.kpi{border:1px solid var(--rule);border-radius:10px;padding:14px 16px}.kpi b{display:block;font-size:26px;letter-spacing:-.02em;white-space:nowrap}
.kpi span{color:var(--muted);font-size:13px}h2{font-size:18px;margin:30px 0 10px}.scroll{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:14px}th{text-align:left;color:var(--muted);font-weight:600;border-bottom:1px solid var(--rule);padding:8px 10px;white-space:nowrap}
td{border-bottom:1px solid var(--rule);padding:8px 10px}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}.tag{display:inline-block;padding:1px 8px;border-radius:99px;background:var(--soft);font-size:12px;white-space:nowrap}
.warn{background:#fff4e5;color:#7a4b00;border-radius:8px;padding:10px 14px;margin-bottom:16px}
</style></head><body><div class="wrap">
<h1>Group view</h1><p class="sub">All brands together · updated ${esc(new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }))} IST · refreshes every minute</p>
${fail.length ? `<p class="warn">Could not read: ${fail.join(', ')}. Figures below leave those out.</p>` : ''}
<div class="kpis">
<div class="kpi"><b>${sum('month')}</b><span>New leads this month</span></div>
<div class="kpi"><b>${rows.reduce((s, r) => s + r.b.leadsTotal, 0)}</b><span>Leads, all time</span></div>
<div class="kpi"><b>${sum('newLeads')}</b><span>Waiting for first contact</span></div>
<div class="kpi"><b>${sum('openCount')}</b><span>Open opportunities</span></div>
<div class="kpi"><b>${sum('wonCount')}</b><span>Opportunities won</span></div>
</div>
<h2>By brand</h2><div class="scroll"><table><thead><tr><th>Brand</th><th class="n">Leads this month</th><th class="n">Waiting</th><th class="n">All leads</th><th class="n">Open opportunities</th><th class="n">Pipeline value</th><th class="n">Won</th><th class="n">Won value</th></tr></thead><tbody>
${rows.map((r) => `<tr><td><a href="https://${esc(r.b.subdomain)}.${esc(BASE_DOMAIN)}/objects/leads">${esc(r.b.brand)}</a></td><td class="n">${r.month}</td><td class="n">${r.newLeads}</td><td class="n">${r.b.leadsTotal}</td><td class="n">${r.openCount}</td><td class="n">${money(r.pipe, r.cur)}</td><td class="n">${r.wonCount}</td><td class="n">${money(r.wonVal, r.cur)}</td></tr>`).join('')}
</tbody></table></div>
<h2>Leads by status</h2><div class="scroll"><table><thead><tr><th>Brand</th>${statuses.map((s) => `<th class="n">${label(s)}</th>`).join('')}</tr></thead><tbody>
${brands.map((b) => `<tr><td>${esc(b.brand)}</td>${statuses.map((s) => `<td class="n">${b.leads.filter((l) => l.status === s).length}</td>`).join('')}</tr>`).join('')}
</tbody></table></div>
<h2>Latest leads across all brands</h2><div class="scroll"><table><thead><tr><th>Lead</th><th>Brand</th><th>Company</th><th>Status</th><th>Source</th><th class="n">Received</th></tr></thead><tbody>
${recent.map((l) => `<tr><td><a href="${esc(recordUrl(l.sub, 'lead', l.id))}">${esc(l.name || 'Unnamed')}</a></td><td>${esc(l.brandName)}</td><td>${esc(l.companyName)}</td><td><span class="tag">${esc(label(l.status))}</span></td><td>${esc(label(l.source))}</td><td class="n">${esc(new Date(l.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }))}</td></tr>`).join('') || '<tr><td colspan="6">No leads yet.</td></tr>'}
</tbody></table></div>
</div></body></html>`;
}

async function handle(req, res, securityHeaders) {
  const send = (status, html) => {
    res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...securityHeaders });
    res.end(html);
  };
  try {
    if (!WORKSPACES.length) return send(404, '<p>Group view is not set up.</p>');
    if (!(await isAllowed(req))) {
      return send(403, '<!doctype html><meta charset="utf-8"><title>Group view</title><body style="font:16px system-ui;padding:40px"><h1>Group view</h1><p>Sign in to the CRM first. This page is only for the Leadership and Admin roles.</p><p><a href="/">Go to the CRM</a></p>');
    }
    send(200, render(await collect()));
  } catch (e) {
    console.error('[group] failed:', e && e.message);
    send(500, '<p>Group view is temporarily unavailable.</p>');
  }
}

module.exports = { handle };
