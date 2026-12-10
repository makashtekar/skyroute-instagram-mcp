import test from 'node:test';
import assert from 'node:assert/strict';
import { SkyRouteClient } from '../src/index.mjs';
import { parseArgs, runCli } from '../bin/cli.mjs';

test('parseArgs parses command, target, key, and params', () => {
  const parsed = parseArgs(['call', 'get_ig_user_about.php', '--key', 'sra_live_123', '--param', 'username=nasa']);
  assert.equal(parsed.command, 'call');
  assert.equal(parsed.target, 'get_ig_user_about.php');
  assert.equal(parsed.apiKey, 'sra_live_123');
  assert.deepEqual(parsed.params, { username: 'nasa' });
});

test('SkyRouteClient throws helpful error when API key is missing', async () => {
  const client = new SkyRouteClient({ apiKey: '' });
  await assert.rejects(() => client.getProfile('nasa'), /Missing API key/);
});

test('runCli prints mcp-config and exits 0', async () => {
  const code = await runCli(['mcp-config', '--key', 'sra_live_demo']);
  assert.equal(code, 0);
});

test('SkyRouteClient formats nested error objects without [object Object]', async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.ok(String(url).includes('media_code=ABC123'));
    return new Response(JSON.stringify({ error: { message: 'All nodes busy' } }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  try {
    const client = new SkyRouteClient({ apiKey: 'sra_live_test' });
    await assert.rejects(() => client.getComments('ABC123'), /Sky Route API HTTP 503: All nodes busy/);
  } finally {
    globalThis.fetch = origFetch;
  }
});
