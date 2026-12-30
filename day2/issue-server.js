// A small read-only MCP server for this workshop. Classic stdio protocol.
// Its only tool reads one fixed teaching file. It accepts no path or URL.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline');
const issue = fs.readFileSync(path.join(__dirname, 'issue.md'), 'utf8');
const tool = {
  name: 'read_issue',
  description: 'Return the fixed MiniShop classroom ticket MS-42 as text.',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
};
const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const send = data => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...data }) + '\n');
let started = false;
function handle(line) {
  let message;
  try { message = JSON.parse(line); }
  catch { return send({ id: null, error: { code: -32700, message: 'Invalid JSON' } }); }
  if (!message || message.jsonrpc !== '2.0' || typeof message.method !== 'string')
    return send({ id: null, error: { code: -32600, message: 'Invalid request' } });
  const { id, method, params } = message;
  if (id === undefined) return;
  const ok = result => send({ id, result });
  const fail = (code, message) => send({ id, error: { code, message } });
  if (method === 'ping') return ok({});
  if (method === 'initialize') {
    started = true;
    return ok({
      protocolVersion: versions.includes(params?.protocolVersion) ? params.protocolVersion : versions[0],
      capabilities: { tools: {} },
      serverInfo: { name: 'minishop-issue', version: '1.0.0' }
    });
  }
  if (method !== 'tools/list' && method !== 'tools/call') return fail(-32601, 'Method not found');
  if (!started) return fail(-32600, 'Initialize first');
  if (method === 'tools/list') return ok({ tools: [tool] });
  const args = params?.arguments === undefined ? {} : params.arguments;
  if (params?.name !== tool.name || !args || typeof args !== 'object' ||
      Array.isArray(args) || Object.keys(args).length) return fail(-32602, 'Use read_issue with no arguments');
  ok({ content: [{ type: 'text', text: issue }] });
}
readline.createInterface({ input: process.stdin, crlfDelay: Infinity }).on('line', handle);
