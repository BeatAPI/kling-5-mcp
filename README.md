# Kling 5 API MCP Server (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/kling-v4-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Kuaishou has not released a public Kling 5.0 API yet. This repository does not invent Kling 5 specs: it exposes production-ready BeatAPI integrations targeting live **Kling v4** (`kling-v4`) and **Kling v4 Flash** (`kling-v4-flash`) today, with a configurable `BEATAPI_MODEL` override for immediate Day-0 upgrade.

Connect Claude Desktop, Claude Code, Cursor, Windsurf, Cline, or any Model Context Protocol (MCP) client directly to **BeatAPI's Kling 5 workflow** (`POST /v1/videos/tasks`, default live model `kling-v4`).

- **Live Model Page & Playground:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `720p (kling-v4)` | **$0.15** / second | $1.20 per 8s clip (native audio included) |
| `1080p (kling-v4)` | **$0.23** / second | $1.84 per 8s clip (native audio included) |
| `720p (kling-v4-flash)` | **$0.0799** / second | $0.6392 per 8s clip (fast tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one API key across every video, image, and audio model.

## Quick Start

### Claude Desktop / Cursor / Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "kling-5": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/kling-5-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add kling-5 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/kling-5-mcp
```

### Local & Docker

```bash
git clone https://github.com/BeatAPI/kling-5-mcp.git
cd kling-5-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start       # stdio (default)
BEATAPI_API_KEY=sk-your-key npm run start:http  # Streamable HTTP at :8000/mcp
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). `kling5_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `kling-v4` | Override target model slug at runtime for instant Day-0 upgrades (supported live models: `kling-v4`, `kling-v4-flash`, `kling-3`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) for Streamable HTTP MCP. |

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **Kling 4.0 Flash API:** [beatapi.io/kling-v4-flash-api](https://beatapi.io/kling-v4-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/kling-5-comfyui](https://github.com/BeatAPI/kling-5-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-kling-5](https://github.com/BeatAPI/n8n-nodes-kling-5)
- **Python / Node / cURL Starter Kit:** [BeatAPI/kling-5-api](https://github.com/BeatAPI/kling-5-api)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
