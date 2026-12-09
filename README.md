<p align="center">
  <img src="assets/banner.svg" alt="Kling 5.0 / Kling 5 MCP Server by BeatAPI" width="100%" />
</p>

# Kling 5.0 / Kling 5 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/kling-5-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/kling-5-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/kling-5-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/kling-5-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/kling-v4-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fkling-5-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local MCP server for model-specific tools and offline pricing inspection. [Client setup guide](https://docs.beatapi.io/integrations/mcp)

> **Watchlist Notice:** Kuaishou has not released a public Kling 5.0 API yet. This repository does not invent Kling 5 specs: it exposes production-ready BeatAPI integrations targeting live **Kling v4** (`kling-v4`) and **Kling v4 Flash** (`kling-v4-flash`) today, with a configurable `BEATAPI_MODEL` override for immediate Day-0 upgrade.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **Kling 5.0 / Kling 5** on BeatAPI (`POST /v1/videos/tasks`, default live route `kling-v4`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Live Model Page & Playground:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Kling 5 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=kling-v4"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Kling 5?

| Capability | BeatAPI (`kling-v4`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 720p (kling-v4): **$0.15**/s · 1080p (kling-v4): **$0.23**/s · 720p (kling-v4-flash): **$0.0799**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Includes native audio with pay-as-you-go per-second billing and automatic refunds on failed jobs | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `720p (kling-v4)` | **$0.15** / second | $1.20 per 8s clip (native audio included) |
| `1080p (kling-v4)` | **$0.23** / second | $1.84 per 8s clip (native audio included) |
| `720p (kling-v4-flash)` | **$0.0799** / second | $0.6392 per 8s clip (fast tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Available MCP Tools & Resources

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `kling5_text_to_video` | `POST /v1/videos/tasks` | Generate 3–30s video (720p/1080p) from a text prompt. |
| `kling5_image_to_video` | `POST /v1/videos/tasks` | Animate a `first_frame_url` (and optional `last_frame_url`) into smooth video. |
| `kling5_reference_to_video` | `POST /v1/videos/tasks` | Multi-modal reference generation with up to 10 images, 5 videos, and 3 audio files (@image_1, @video_1, @voice_1). |
| `kling5_get_task` | `GET /v1/tasks/{task_id}` | Check status, usage receipt, and final MP4 URL (supports `wait_until_done: true`). |
| `kling5_upload_file` | `POST /v1/files` | Upload local image/video/audio files directly and get back a public HTTPS URL. |
| `kling5_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `kling-v4` specs, watchlist status, and verified per-second rates. |

- **MCP Resource:** `kling-5://specs` — machine-readable JSON contract, live model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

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

### 2. Claude Code CLI

```bash
claude mcp add kling-5 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/kling-5-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/kling-5-mcp.git
cd kling-5-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-kling-5-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-kling-5-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-kling-5-mcp
```

## Example Agent Prompts

- *"Call `kling5_pricing_and_specs` and estimate the exact cost of a 10-second 720p clip on BeatAPI."*
- *"Generate a 5-second 720p 16:9 video of a ceramicist shaping wet clay in warm morning studio light using `kling5_text_to_video`."*
- *"Upload `./keyframe.png` with `kling5_upload_file`, then animate it into a cinematic 5-second dolly-in shot via `kling5_image_to_video`."*
- *"Poll task `tsk_12345` with `kling5_get_task` (`wait_until_done: true`) and return the final MP4 URL."*

## Production Prompt & Workflow Cookbook (Kling v4 / Kling 5 Watchlist)

Live `kling-v4` stands out for **physical motion realism**, **up to 10 keyframe references**, and **bundled native audio**:

### Recipe 1: Multi-Keyframe Storyboard Continuity
- Supply sequential keyframe URLs via `images` (up to 10) and describe the camera arc between beats:
  > *"Smooth crane movement transitioning from the wide harbor establishing keyframe into a tight portrait of the captain stepping onto the wet deck, authentic gull cries and harbor bell."*
- **Critical Contract Rule:** When passing `images` to `kling-v4`, **omit `aspect_ratio`** (the gateway derives framing from the input image; our clients strip it automatically so you never hit HTTP 422).

### Recipe 2: Subject + Voice Anchoring (`@image_1`, `@video_1`, `@voice_1`)
- Kling v4 uses underscore citation tags (`@image_1`, `@video_1`, `@voice_1`) rather than unseparated indices:
  > *"Keep the chef from `@image_1` plating pasta in a warm trattoria kitchen, matching the handheld push-in of `@video_1` and spoken cadence of `@voice_1`."*

### Recipe 3: Flash-First Rapid Prototyping
- Draft motion timing at `kling-v4-flash` 720p (**$0.0799/sec**, nearly half the cost of standard `kling-v4` 720p at `$0.15/sec`), then upgrade hero clips to `kling-v4` 1080p.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "kling-v4",
    "prompt": "Slow tracking shot across misty cedar mountains at sunrise, crisp natural wind ambience.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `kling5_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `kling-v4` | Runtime model override for Day-0 switching (live options: `kling-v4`, `kling-v4-flash`, `kling-3`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `kling-v4` (selectable live models: `kling-v4`, `kling-v4-flash`, `kling-3`)
- Important contract rule: **do not send `aspect_ratio` when `images` is provided** on Kling v4 (aspect ratio is inherited from the input image; our clients handle this automatically).
- Supports 3–30 second clips in 720p/1080p with native audio and up to 10 keyframes / 10 reference images + 5 videos + 3 voices (`@image_1`, `@video_1`, `@voice_1`).
- Use `kling-v4-flash` for high-volume drafts at `$0.0799/sec` (720p).

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Do not send `aspect_ratio` alongside `images` on Kling v4; verify duration/resolution bounds. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Kling 5.0 / Kling 5 officially released yet?
No. Kuaishou (Kling AI) has not launched a confirmed public `kling-5` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`kling-v4`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Kling 5 via BeatAPI?
Live Kling v4 on BeatAPI: 720p $0.15/s ($1.20/8s) · 1080p $0.23/s ($1.84/8s); Flash 720p $0.0799/s ($0.64/8s). There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new Kling 5 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference images, videos, audio, and watermark-free output?
Yes. Live `kling-v4` accepts up to **10 reference images**, **5 reference videos**, and **3 audio files** (@image_1, @video_1, @voice_1) with resolutions up to **1080p** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `kling5_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `kling5_pricing_and_specs`).

## Related BeatAPI Projects

- **Kling 4.0 API Pricing Breakdown:** [beatapi.io/blog/kling-4-0-api-pricing](https://beatapi.io/blog/kling-4-0-api-pricing)
- **Kling 4.0 Release Deep Dive:** [beatapi.io/blog/kling-4-release](https://beatapi.io/blog/kling-4-release)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **Kling 4.0 Flash API:** [beatapi.io/kling-v4-flash-api](https://beatapi.io/kling-v4-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/kling-5-comfyui](https://github.com/BeatAPI/kling-5-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-kling-5](https://github.com/BeatAPI/n8n-nodes-kling-5)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/kling-5-api](https://github.com/BeatAPI/kling-5-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
