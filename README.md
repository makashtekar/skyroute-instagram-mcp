# Sky Route Instagram MCP Server & REST API

[![Remote MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP-38bdf8)](https://skyrouteapi.com/mcp)
[![OpenAPI 3.0](https://img.shields.io/badge/OpenAPI-3.0%20%2F%203.1-10b981)](https://api.skyrouteapi.com/openapi.json)
[![Zero-Charge Guarantee](https://img.shields.io/badge/Billing-HTTP%20200%20Only-6366f1)](https://skyrouteapi.com)
[![M8ven Score](https://m8ven.ai/badge/mcp/makashtekar/skyroute-instagram-mcp)](https://m8ven.ai/mcp/makashtekar/skyroute-instagram-mcp?s=readme)

Official **Remote MCP Server** and developer quickstarts for **[Sky Route API](https://skyrouteapi.com)** — retrieve real-time public Instagram data (profiles, Reels, Stories, Highlights, followers, comments, likers, and hashtag/keyword search) **without Instagram login, cookies, or proxy setup**.

- **Remote MCP Endpoint (Streamable HTTP + OAuth 2.1):** `https://api.skyrouteapi.com/mcp`
- **REST API Base URL:** `https://api.skyrouteapi.com/v1`
- **Free Tier:** **200 free HTTP 200 calls** on signup at [skyrouteapi.com/register](https://skyrouteapi.com/register) (no credit card required)
- **Zero-Charge Guarantee:** Only `HTTP 200` responses with valid JSON deduct credits. Upstream `429`s, timeouts, or errors cost `$0.00`.
- **LLM Discovery:** [`llms.txt`](https://skyrouteapi.com/llms.txt) · [`llms-full.txt`](https://skyrouteapi.com/llms-full.txt) · [`openapi-gpt.json`](https://api.skyrouteapi.com/openapi-gpt.json)

---

## Quick Connect (No Local Install Required)

### 1. Cursor / Windsurf / Claude / Gemini CLI (`mcpServers` JSON)

Add the following to your `.cursor/mcp.json`, `claude_desktop_config.json`, or `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "skyroute-instagram": {
      "httpUrl": "https://api.skyrouteapi.com/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_SKYROUTE_API_KEY"
      }
    }
  }
}
```

### 2. ChatGPT (Custom MCP Server / Plugins)

1. Open **ChatGPT → Plugins / Connectors → Add custom MCP server**.
2. Enter Server URL: `https://api.skyrouteapi.com/mcp`
3. Select **OAuth** (auto-discovered via RFC 8414 / RFC 9728 `/.well-known/oauth-authorization-server`).
4. Alternatively, import `https://api.skyrouteapi.com/openapi-gpt.json` into a **Custom GPT Action**.

### 3. Test with `curl`

```bash
curl -X POST https://api.skyrouteapi.com/mcp \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SKYROUTE_API_KEY" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

---

## Available Instagram Endpoints & MCP Tools (19 Endpoints)

| Category | Endpoint | Key Parameters |
| :--- | :--- | :--- |
| **Profiles & IDs** | `/v1/get_ig_user_id.php` | `username` |
| | `/v1/get_ig_user_about.php` | `username` |
| | `/v1/ig_get_fb_profile_hover.php` | `username` |
| | `/v1/get_ig_similar_accounts.php` | `user_id` |
| **Posts & Reels** | `/v1/get_ig_user_posts.php` | `username`, `max_id` |
| | `/v1/get_ig_user_reels.php` | `user_id`, `max_id` |
| | `/v1/get_ig_reel_info.php` | `code` / `shortcode` |
| | `/v1/get_ig_user_tagged_posts.php` | `user_id`, `max_id` |
| **Stories & Highlights** | `/v1/get_ig_user_stories.php` | `user_id` |
| | `/v1/get_ig_user_highlights.php` | `user_id` |
| | `/v1/get_highlights_stories.php` | `highlight_id` |
| **Comments & Likers** | `/v1/get_media_data.php` | `code` |
| | `/v1/get_media_comments.php` | `code`, `min_id` |
| | `/v1/get_media_child_comments.php` | `code`, `comment_id` |
| | `/v1/get_media_likers.php` | `code` |
| **Followers** | `/v1/get_ig_user_followers_v2.php` | `user_id`, `max_id` |
| | `/v1/get_ig_user_followers.php` | `user_id` (legacy) |
| **Search & Discovery** | `/v1/search_ig.php` | `search_query` |
| | `/v1/search_hashtag.php` | `hashtag` |

---

## REST API & CLI Quickstarts

### Zero-Install CLI (`npx skyroute-instagram`)

```bash
export SKY_ROUTE_API_KEY="sra_live_your_key"

npx skyroute-instagram profile nasa
npx skyroute-instagram id nasa
npx skyroute-instagram posts nasa
npx skyroute-instagram search "fitness london"
npx skyroute-instagram mcp-config
```

### Node.js SDK (`npm install skyroute-instagram`)

```js
import { SkyRouteClient } from 'skyroute-instagram';

const client = new SkyRouteClient({ apiKey: process.env.SKY_ROUTE_API_KEY });
const profile = await client.getProfile('nasa');
console.log(profile);
```

See also [`examples/python_quickstart.py`](./examples/python_quickstart.py) and [`examples/node_quickstart.mjs`](./examples/node_quickstart.mjs).

```python
import os, requests

res = requests.get(
    "https://api.skyrouteapi.com/v1/get_ig_user_about.php",
    params={"username": "nasa"},
    headers={"X-API-Key": os.environ["SKY_ROUTE_API_KEY"]},
    timeout=15,
)
res.raise_for_status()
print(res.json())
```

---

## Links & Documentation
- **MCP Server Guide:** [skyrouteapi.com/mcp](https://skyrouteapi.com/mcp)
- **Full Documentation:** [skyrouteapi.com/docs/](https://skyrouteapi.com/docs/)
- **Free Profile Analyzer:** [skyrouteapi.com/tools/instagram-profile-analyzer](https://skyrouteapi.com/tools/instagram-profile-analyzer)
- **Support:** `support@skyrouteapi.com`
