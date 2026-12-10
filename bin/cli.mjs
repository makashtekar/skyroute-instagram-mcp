#!/usr/bin/env node
import { realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { SkyRouteClient } from '../src/index.mjs';

const HELP = `skyroute-instagram — Sky Route Instagram Data CLI & Remote MCP Helper

Usage:
  skyroute-instagram <command> [target] [--key <sra_live_...>]

Commands:
  profile <username>          Fetch public profile & account about metadata
  id <username>               Convert @username to numeric Instagram user_id
  posts <username>            Fetch public user posts
  reels <user_id>             Fetch user Reels (requires numeric user_id)
  stories <user_id>           Fetch active 24h Stories (requires numeric user_id)
  comments <shortcode>        Fetch post/Reel comments by shortcode
  search <query>              Search public Instagram accounts
  hashtag <tag>               Search posts by hashtag
  call <endpoint.php>         Call any endpoint with --param key=value
  mcp-config                  Print MCP JSON config for Cursor / Claude / Gemini CLI

Options:
  --key <api_key>             Sky Route API key (or set SKY_ROUTE_API_KEY env var)
  --param <k=v>               Query parameter for 'call' (repeatable)
  -h, --help                  Show this help message

Get 200 free HTTP 200 calls at https://skyrouteapi.com/register
Docs: https://skyrouteapi.com/docs/ | MCP: https://skyrouteapi.com/mcp`;

export function parseArgs(argv) {
  const positional = [];
  const params = {};
  let apiKey = '';
  let help = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      help = true;
    } else if (arg === '--key' && argv[i + 1]) {
      apiKey = argv[++i];
    } else if (arg === '--param' && argv[i + 1]) {
      const pair = argv[++i];
      const eq = pair.indexOf('=');
      if (eq > 0) params[pair.slice(0, eq)] = pair.slice(eq + 1);
    } else if (!arg.startsWith('-')) {
      positional.push(arg);
    }
  }
  return { command: positional[0] || '', target: positional[1] || '', apiKey, params, help };
}

export async function runCli(argv = process.argv.slice(2)) {
  const { command, target, apiKey, params, help } = parseArgs(argv);

  if (help || !command) {
    console.log(HELP);
    return 0;
  }

  if (command === 'mcp-config') {
    console.log(JSON.stringify({
      mcpServers: {
        'skyroute-instagram': {
          httpUrl: 'https://api.skyrouteapi.com/mcp',
          headers: {
            Authorization: `Bearer ${apiKey || process.env.SKY_ROUTE_API_KEY || 'YOUR_SKYROUTE_API_KEY'}`,
          },
        },
      },
    }, null, 2));
    return 0;
  }

  const client = new SkyRouteClient({ apiKey });
  let result;

  switch (command) {
    case 'profile':
      result = await client.getProfile(target);
      break;
    case 'id':
      result = await client.getUserId(target);
      break;
    case 'posts':
      result = await client.getPosts(target);
      break;
    case 'reels':
      result = await client.getReels(target);
      break;
    case 'stories':
      result = await client.getStories(target);
      break;
    case 'comments':
      result = await client.getComments(target);
      break;
    case 'search':
      result = await client.search(target);
      break;
    case 'hashtag':
      result = await client.searchHashtag(target);
      break;
    case 'call':
      result = await client.call(target, params);
      break;
    default:
      console.error(`Unknown command: ${command}\nRun 'skyroute-instagram --help' for usage.`);
      return 1;
  }

  console.log(JSON.stringify(result, null, 2));
  return 0;
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;

if (isDirectRun) {
  runCli().then(
    (code) => process.exit(code),
    (err) => {
      console.error(err.message);
      process.exit(1);
    }
  );
}
