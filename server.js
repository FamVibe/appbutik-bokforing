// Startar Appbutik till bokföring lokalt: npm start (eller node server.js). Inga externa paket, Node 18+.
// Rapporterna läses i webbläsaren. Med en API-nyckel från Accounted kan sidan även lägga upp i Accounted:
//   Windows PowerShell:  $env:ACCOUNTED_API_KEY="gnubok_sk_..."; npm start
//   macOS/Linux:         ACCOUNTED_API_KEY=gnubok_sk_... npm start
// Eller klistra in nyckeln på sidan. Den hålls bara i minnet i den här servern tills du stänger den,
// och skickas aldrig tillbaka till webbläsaren.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { exec } = require('child_process');

const root = __dirname;
const port = Number(process.env.PORT) || 5173;
let KEY = (process.env.ACCOUNTED_API_KEY || '').trim();
const BASE = (process.env.ACCOUNTED_API_URL || 'https://app.accounted.se/api/v1').replace(/\/$/, '');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
};

// ---- Accounted, through the key in this process only ----
let company = null;

async function call(method, p, { body, query, form } = {}) {
  const url = new URL(BASE + p);
  for (const [k, v] of Object.entries(query || {})) if (v !== undefined && v !== '') url.searchParams.set(k, String(v));
  const headers = { Authorization: `Bearer ${KEY}`, Accept: 'application/json' };
  if (method !== 'GET') headers['Idempotency-Key'] = crypto.randomUUID();
  let payload;
  if (form) payload = form;
  else if (body) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  const r = await fetch(url, { method, headers, body: payload });
  const text = await r.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { json = null; }
  if (!r.ok) {
    const e = (json && json.error) || {};
    const err = new Error(e.message || text.slice(0, 300) || `HTTP ${r.status}`);
    err.status = r.status; err.code = e.code || `HTTP_${r.status}`;
    throw err;
  }
  return json;
}

async function status() {
  if (!KEY) return { connected: false, reason: 'no_key' };
  const g = (await call('GET', '/api-key')).data;
  const rw = (g.companies || []).filter((c) => c.access === 'read_write');
  const wanted = process.env.ACCOUNTED_COMPANY_ID;
  const pick = wanted ? (g.companies || []).find((c) => c.id === wanted) : rw[0] || (g.companies || [])[0];
  if (!pick) return { connected: false, reason: 'no_company' };
  company = pick.id;
  return { connected: true, mode: g.mode, access: pick.access, companies: (g.companies || []).length };
}
const cid = async () => { if (!company) await status(); if (!company) throw Object.assign(new Error('Ingen företag kopplat till nyckeln'), { status: 400, code: 'NO_COMPANY' }); return company; };

async function periodFor(date) {
  const d = (await call('GET', `/companies/${await cid()}/fiscal-periods`)).data;
  const list = (d && d.fiscal_periods) || [];
  const p = list.find((f) => f.period_start <= date && date <= f.period_end && !f.is_closed && !f.locked_at);
  if (!p) throw Object.assign(new Error(`Inget öppet räkenskapsår för ${date}`), { status: 400, code: 'NO_OPEN_PERIOD' });
  return p.id;
}

async function upload({ file_name, base64, journal_entry_id }) {
  const fd = new FormData();
  fd.append('file', new Blob([Buffer.from(base64, 'base64')], { type: 'application/pdf' }), file_name);
  fd.append('upload_source', 'api');
  if (journal_entry_id) fd.append('journal_entry_id', journal_entry_id);
  return (await call('POST', `/companies/${await cid()}/documents`, { form: fd })).data;
}

const routes = {
  'GET status': async () => status(),
  'POST key': async (_q, b) => {
    const k = String(b.key || '').trim();
    if (!/^gnubok_sk_[A-Za-z0-9_-]{8,}$/.test(k)) throw Object.assign(new Error('Det ser inte ut som en API-nyckel från Accounted (gnubok_sk_...).'), { status: 400, code: 'BAD_KEY' });
    const prev = KEY; KEY = k; company = null;
    try { const st = await status(); if (!st.connected) throw Object.assign(new Error('Nyckeln når inget företag.'), { status: 400, code: 'NO_COMPANY' }); return st; }
    catch (e) { KEY = prev; company = null; throw e; }
  },
  'POST logout': async () => { KEY = ''; company = null; return { connected: false, reason: 'no_key' }; },
  'GET accounts': async () => {
    const d = (await call('GET', `/companies/${await cid()}/accounts`, { query: { active: 'true' } })).data;
    return { accounts: ((d && d.accounts) || []).map((a) => ({ account_number: a.account_number, account_name: a.account_name })) };
  },
  'GET transactions': async (q) => {
    const j = await call('GET', `/companies/${await cid()}/transactions`, { query: { status: 'unbooked', search: q.get('search') || '', limit: 50 } });
    return { transactions: j.data || [] };
  },
  'POST categorize': async (_q, b) => {
    if (!/^[0-9a-f-]{36}$/i.test(b.transaction_id || '') || !/^\d{4}$/.test(b.account || '')) throw Object.assign(new Error('Ogiltig bankrad eller konto'), { status: 400, code: 'BAD_INPUT' });
    const id = await cid();
    let doc = null;
    if (!b.dry_run && b.pdf_base64) {
      try {
        doc = await upload({ file_name: b.file_name || 'underlag.pdf', base64: b.pdf_base64 });
        await call('POST', `/companies/${id}/transactions/${b.transaction_id}/attach-document`, { body: { document_id: doc.id } });
      } catch (e) { doc = { error: e.message, code: e.code }; }
    }
    const j = await call('POST', `/companies/${id}/transactions/${b.transaction_id}/categorize`, {
      query: { dry_run: b.dry_run ? 'true' : '' },
      body: { is_business: true, category: 'income_services', account_override: b.account, user_description: String(b.notes || '').slice(0, 500) },
    });
    return { result: j.data, document: doc, dry_run: !!b.dry_run };
  },
  'POST voucher': async (_q, b) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.entry_date || '') || !Array.isArray(b.lines) || b.lines.length < 2) throw Object.assign(new Error('Ogiltig verifikation'), { status: 400, code: 'BAD_INPUT' });
    const id = await cid();
    const lines = b.lines.map((l) => ({ account_number: String(l.account_number), debit_amount: Number(l.debit_amount || 0), credit_amount: Number(l.credit_amount || 0), line_description: String(l.line_description || '').slice(0, 200) }));
    const j = await call('POST', `/companies/${id}/journal-entries`, {
      query: { dry_run: b.dry_run ? 'true' : '' },
      body: { fiscal_period_id: await periodFor(b.entry_date), entry_date: b.entry_date, description: String(b.description).slice(0, 200), source_type: 'manual', lines },
    });
    const entry = j.data || {};
    let doc = null;
    if (!b.dry_run && entry.id && b.pdf_base64) {
      try { doc = await upload({ file_name: b.file_name || 'underlag.pdf', base64: b.pdf_base64, journal_entry_id: entry.id }); }
      catch (e) { doc = { error: e.message, code: e.code }; }
    }
    return { result: entry, document: doc, dry_run: !!b.dry_run };
  },
};

async function api(req, res, name) {
  const send = (code, obj) => res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(JSON.stringify(obj));
  const host = (req.headers.host || '').split(':')[0];
  if (!['localhost', '127.0.0.1'].includes(host)) return send(403, { error: { code: 'FORBIDDEN', message: 'Endast lokalt' } });
  const origin = req.headers.origin;
  if (origin && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return send(403, { error: { code: 'FORBIDDEN', message: 'Endast från den lokala sidan' } });
  if (req.method === 'POST' && !String(req.headers['content-type'] || '').startsWith('application/json')) return send(415, { error: { code: 'JSON_ONLY', message: 'Skicka JSON' } });
  const fn = routes[`${req.method} ${name}`];
  if (!fn) return send(404, { error: { code: 'NOT_FOUND', message: 'Okänt anrop' } });
  if (!['status', 'key', 'logout'].includes(name) && !KEY) return send(400, { error: { code: 'NO_KEY', message: 'Ingen API-nyckel. Starta med ACCOUNTED_API_KEY.' } });
  let body = {};
  if (req.method === 'POST') {
    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > 6e6) return send(413, { error: { code: 'TOO_LARGE', message: 'För stor' } }); chunks.push(c); }
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return send(400, { error: { code: 'BAD_JSON', message: 'Ogiltig JSON' } }); }
  }
  try { send(200, await fn(new URL(req.url, 'http://localhost').searchParams, body)); }
  catch (e) { send(e.status && e.status < 600 ? e.status : 502, { error: { code: e.code || 'ERROR', message: e.message } }); }
}

// ---- Static files ----
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const m = /^\/api\/accounted\/([a-z]+)$/.exec(pathname);
  if (m) { api(req, res, m[1]); return; }
  let rel = decodeURIComponent(pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(root, rel));
  const hidden = path.relative(root, file).split(path.sep).some((part) => part.startsWith('.'));
  if (!file.startsWith(root + path.sep) || hidden || /server\.js$|package\.json$/.test(file)) {
    res.writeHead(403).end('Ingen åtkomst');
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Hittades inte'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(data);
  });
});

server.listen(port, '127.0.0.1', () => {
  const url = `http://localhost:${port}/`;
  console.log(`Appbutik till bokföring körs på ${url}`);
  console.log(KEY ? `Accounted: API-nyckel hittad (${KEY.startsWith('gnubok_sk_test_') ? 'testnyckel, inget sparas' : 'skarp nyckel'}).` : 'Accounted: ingen API-nyckel än. Klistra in den på sidan för att lägga upp i Accounted.');
  console.log('Stoppa med Ctrl+C.');
  if (process.env.NO_OPEN) return;
  const cmd = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd, () => {});
});
