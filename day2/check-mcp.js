// Exercise the local server over standard input/output. No model or login needed.
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const rpc = (id, method, params = {}) => ({ jsonrpc: '2.0', id, method, params });
const requests = [
  rpc(1, 'initialize', { protocolVersion: '2025-11-25', capabilities: {},
    clientInfo: { name: 'class-check', version: '1.0.0' } }),
  rpc(undefined, 'notifications/initialized'),
  rpc(2, 'tools/list'),
  rpc(3, 'tools/call', { name: 'read_issue', arguments: {} }),
  rpc(4, 'tools/call', { name: 'read_issue', arguments: { extra: true } })
];
const proc = spawnSync(process.execPath, [path.join(__dirname, 'issue-server.js')], {
  encoding: 'utf8', timeout: 5000, input: requests.map(r => JSON.stringify(r)).join('\n') + '\n'
});
assert.equal(proc.status, 0, String(proc.error || proc.stderr));
const [init, list, call, invalid] = proc.stdout.trim().split('\n').map(s => JSON.parse(s));
assert.equal(init.result.protocolVersion, '2025-11-25');
assert.deepEqual(list.result.tools.map(t => t.name), ['read_issue']);
assert.equal(invalid.error.code, -32602);
const text = call.result.content[0].text;
assert.match(text, /MS-42/);
assert.match(text, /SAVE10/);
console.log('Tool list: read_issue. Extra arguments rejected.\n');
console.log(text);
