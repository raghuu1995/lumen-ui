// Mock LUMEN API for Day 17. No dependencies: `npm run mock` → http://localhost:3001
//   GET  /api/counterparties?q=ho   20 counterparties, answers in 1-3 s (slower for short terms)
//   GET  /api/trades                trades captured so far
//   POST /api/trades                capture a trade; honours the Idempotency-Key header
//   GET  /api/prices                latest HH price, changes every call
// Add ?fail=1 to any URL to get a 500, to test your error handling.
import { createServer } from 'node:http';

const PORT = Number(process.env.PORT ?? 3001);
const COUNTERPARTIES = [
  'Atlas Energy', 'Baltic Gas', 'Cedar LNG', 'Delta Shipping', 'Eastgate Power', 'Fjord Trading',
  'Global Gas Partners', 'Harbor Fuels', 'Hoshino Gas', 'Hokkaido Utilities', 'Hoshino Shipping', 'Ionic Energy',
  'Jade Commodities', 'Kestrel Oil', 'Meridian LNG Supply', 'Northwind Trading', 'Orion Utilities', 'Pacific Basin LNG',
  'Quayside Energy', 'Riverton Gas',
].map((name, i) => ({ id: `CP-${String(i + 1).padStart(3, '0')}`, name }));

const trades = [];
const byIdempotencyKey = new Map();
let hh = 3.25;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' });
  res.end(JSON.stringify(body));
};
const readBody = (req) => new Promise((resolve) => {
  let data = '';
  req.on('data', (c) => (data += c));
  req.on('end', () => resolve(data ? JSON.parse(data) : {}));
});

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (url.searchParams.get('fail') === '1') return send(res, 500, { error: 'Simulated server error' });

  if (req.method === 'GET' && url.pathname === '/api/counterparties') {
    const q = (url.searchParams.get('q') ?? '').toLowerCase();
    await sleep(q.length <= 2 ? 3000 : 1000 + Math.random() * 1000);
    return send(res, 200, COUNTERPARTIES.filter((c) => c.name.toLowerCase().includes(q)));
  }
  if (req.method === 'GET' && url.pathname === '/api/trades') return send(res, 200, trades);
  if (req.method === 'POST' && url.pathname === '/api/trades') {
    const key = req.headers['idempotency-key'];
    if (key && byIdempotencyKey.has(key)) return send(res, 200, byIdempotencyKey.get(key));
    const body = await readBody(req);
    await sleep(400);
    const trade = { ...body, id: `T-27-${String(trades.length + 1).padStart(3, '0')}`, version: 1 };
    trades.push(trade);
    if (key) byIdempotencyKey.set(key, trade);
    return send(res, 201, trade);
  }
  if (req.method === 'GET' && url.pathname === '/api/prices') {
    hh = Math.round((hh + (Math.random() - 0.5) * 0.2) * 100) / 100;
    await sleep(200 + Math.random() * 800);
    return send(res, 200, { hub: 'HH', priceUsdPerMmbtu: hh, at: new Date().toISOString() });
  }
  send(res, 404, { error: 'Not found' });
}).listen(PORT, () => console.log(`LUMEN mock API on http://localhost:${PORT}/api`));
