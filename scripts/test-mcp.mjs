// Tests the MCP server (public/mcp.php). Run after a build: `npm run mcp:test` starts out/ on local PHP,
// `npm run mcp:test -- https://fryit.pk/mcp.php` tests the live one. Nothing is ordered or sent.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';

let url = process.argv[2];
let php;
if (!url) {
  const port = 20000 + Math.floor(Math.random() * 20000);
  php = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', 'out'], { stdio: 'ignore' });
  php.on('error', () => {
    console.error('mcp:test needs PHP on your PATH');
    process.exit(1);
  });
  url = `http://127.0.0.1:${port}/mcp.php`;
  for (let i = 0; i < 40; i++) {
    if (await fetch(url).catch(() => null)) break;
    await new Promise((r) => setTimeout(r, 100));
  }
}

const V = '2026-07-28';
const K = 'io.modelcontextprotocol/';
const post = async (body, headers = {}) => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    throw new Error(`HTTP ${res.status}, not JSON: ${text.slice(0, 200)}`);
  }
  return { status: res.status, json };
};
const modern = (method, params = {}, headers = {}) =>
  post(
    { jsonrpc: '2.0', id: 1, method, params: { ...params, _meta: { [`${K}protocolVersion`]: V, [`${K}clientCapabilities`]: {} } } },
    { 'MCP-Protocol-Version': V, 'Mcp-Method': method, ...(params.name && { 'Mcp-Name': params.name }), ...headers },
  );
const legacy = (method, params, headers = { 'MCP-Protocol-Version': '2025-06-18' }) => post({ jsonrpc: '2.0', id: 'a', method, params }, headers);
const order = async (args) => (await modern('tools/call', { name: 'create_order_link', arguments: args })).json.result;
const site = JSON.parse(readFileSync('out/menu.json', 'utf8'));

const tests = {
  'GET is refused with a readable message': async () => {
    const r = await fetch(url);
    assert.equal(r.status, 405);
    assert.match(await r.text(), /^This is the Fry It MCP server/);
  },
  'discover (current protocol)': async () => {
    const { status, json } = await modern('server/discover');
    assert.equal(status, 200);
    assert.equal(json.result.resultType, 'complete');
    assert.ok(json.result.supportedVersions.includes(V));
    assert.deepEqual(json.result.capabilities, { tools: {} });
  },
  'initialize, notification, ping (older protocol)': async () => {
    const { json } = await legacy('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } }, {});
    assert.equal(json.result.protocolVersion, '2025-06-18');
    assert.equal((await legacy('initialize', { protocolVersion: '1999-01-01' }, {})).json.result.protocolVersion, '2025-11-25');
    const n = await post({ jsonrpc: '2.0', method: 'notifications/initialized' });
    assert.deepEqual(n, { status: 202, json: null });
    assert.deepEqual((await legacy('ping')).json.result, {});
  },
  'tools/list in both protocols': async () => {
    const [a, b] = await Promise.all([modern('tools/list'), legacy('tools/list')]);
    assert.deepEqual(a.json.result.tools.map((t) => t.name), ['get_menu', 'get_shop_info', 'create_order_link']);
    assert.deepEqual(a.json.result.tools, b.json.result.tools);
    assert.equal(a.json.result.cacheScope, 'public');
    assert.deepEqual(a.json.result.tools[0].inputSchema.properties, {});
  },
  'get_menu matches the website': async () => {
    const { json } = await modern('tools/call', { name: 'get_menu' });
    assert.deepEqual(json.result.structuredContent.categories, site.categories);
    assert.deepEqual(JSON.parse(json.result.content[0].text), json.result.structuredContent);
  },
  'get_shop_info has hours, area and payment': async () => {
    const s = (await legacy('tools/call', { name: 'get_shop_info', arguments: {} })).json.result.structuredContent;
    assert.deepEqual([s.openingHours, s.deliveryAreas, s.paymentMethods], [site.openingHours, site.deliveryAreas, site.paymentMethods]);
    assert.ok(s.openingHours && s.address);
  },
  'order link: total, wording and note': async () => {
    const r = await order({ items: [{ name: 'curly fries', quantity: 1 }, { name: 'FryIt Special Zinger', quantity: 2 }, { name: 'crispy wings 6pc', quantity: 1 }], note: 'Extra mayo & "no" onion 🍔' });
    const price = (n) => site.categories.flatMap((c) => c.items).find((i) => i.name === n).price;
    const [z, f, w] = ['FryIt Special Zinger', 'Curly Fries', 'Crispy Wings · 6 pc'].map(price);
    const total = 2 * z + f + w;
    assert.equal(r.structuredContent.total, total);
    const link = new URL(r.structuredContent.orderLink);
    assert.equal(link.origin + link.pathname, site.whatsapp.split('?')[0]);
    assert.equal(
      link.searchParams.get('text'),
      `Hi Fry It, I'd like to order:\n\n• 2 × FryIt Special Zinger (Chicken Burgers) – Rs ${2 * z}\n• 1 × Curly Fries (Fries) – Rs ${f}\n• 1 × Crispy Wings · 6 pc (Wings & Tenders) – Rs ${w}\n\nTotal: Rs ${total} (4 items)\n\nExtra mayo & "no" onion 🍔`,
    );
  },
  'bad orders get a helpful error': async () => {
    const item = (name, quantity) => ({ items: [{ name, quantity }] });
    assert.match((await order(item('zinger', 1))).content[0].text, /Did you mean: FryIt Special Zinger/);
    for (const args of [{}, { items: [] }, { items: 'x' }, { items: [1] }, item('Pizza', 1), item('', 1), item('Curly Fries', 0), item('Curly Fries', -2), item('Curly Fries', 51), item('Curly Fries', 1.5), item('Curly Fries', '2'), { ...item('Curly Fries', 1), note: 'x'.repeat(301) }, { ...item('Curly Fries', 1), note: 5 }]) {
      assert.equal((await order(args)).isError, true, JSON.stringify(args));
    }
  },
  'bad requests get the right protocol error': async () => {
    const code = async (p) => ((r) => [r.status, r.json.error.code])(await p);
    assert.deepEqual(await code(post('{nope')), [400, -32700]);
    assert.deepEqual(await code(post('[]')), [400, -32600]);
    assert.deepEqual(await code(modern('nope')), [404, -32601]);
    assert.deepEqual(await code(legacy('nope')), [200, -32601]);
    assert.deepEqual(await code(modern('tools/call', { name: 'nope' })), [400, -32602]);
    assert.deepEqual(await code(modern('tools/list', {}, { 'Mcp-Method': 'other' })), [400, -32020]);
    assert.deepEqual(await code(legacy('tools/list', {}, { 'MCP-Protocol-Version': '1900-01-01' })), [400, -32022]);
    assert.deepEqual(await code(post({ jsonrpc: '2.0', id: 1, method: 'server/discover', params: { _meta: { [`${K}protocolVersion`]: '1900-01-01' } } })), [400, -32022]);
    assert.equal((await post(JSON.stringify({ a: 'x'.repeat(70000) }))).status, 413);
  },
};

let failed = 0;
for (const [name, run] of Object.entries(tests)) {
  try {
    await run();
    console.log(`ok    ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}\n      ${e.message}`);
  }
}
php?.kill();
console.log(failed ? `mcp:test: ${failed} failed` : `mcp:test: all ${Object.keys(tests).length} passed (${url})`);
process.exitCode = failed ? 1 : 0;
