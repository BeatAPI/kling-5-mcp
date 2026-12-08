export const SERVER_NAME = "beatapi-kling-5-mcp";
export const SERVER_VERSION = '1.1.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "kling-v4";
export const MODEL_ENDPOINT = "/v1/videos/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/kling-v4-api";

export const MODEL_SPECS = {
  "displayName": "Kling 5",
  "status": "watchlist",
  "watchlistNote": "Kuaishou has not released a public Kling 5.0 API yet. This repository does not invent Kling 5 specs: it exposes production-ready BeatAPI integrations targeting live **Kling v4** (`kling-v4`) and **Kling v4 Flash** (`kling-v4-flash`) today, with a configurable `BEATAPI_MODEL` override for immediate Day-0 upgrade.",
  "maker": "Kuaishou (Kling AI)",
  "defaultModel": "kling-v4",
  "supportedLiveModels": [
    "kling-v4",
    "kling-v4-flash",
    "kling-3"
  ],
  "endpoint": "POST /v1/videos/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "720p",
    "1080p"
  ],
  "aspectRatios": [
    "16:9",
    "9:16",
    "1:1",
    "21:9"
  ],
  "duration": {
    "min": 3,
    "max": 30,
    "default": 5
  },
  "maxFrames": 10,
  "refs": {
    "images": 10,
    "videos": 5,
    "audios": 3,
    "audioRequiresVisual": false,
    "citationStyle": "@image_1, @video_1, @voice_1"
  },
  "pricingSummary": "Live Kling v4 on BeatAPI: 720p $0.15/s ($1.20/8s) · 1080p $0.23/s ($1.84/8s); Flash 720p $0.0799/s ($0.64/8s)",
  "pricingTable": [
    {
      "tier": "720p (kling-v4)",
      "rate": 0.15,
      "note": "$1.20 per 8s clip (native audio included)"
    },
    {
      "tier": "1080p (kling-v4)",
      "rate": 0.23,
      "note": "$1.84 per 8s clip (native audio included)"
    },
    {
      "tier": "720p (kling-v4-flash)",
      "rate": 0.0799,
      "note": "$0.6392 per 8s clip (fast tier)"
    }
  ],
  "livePageUrl": "https://beatapi.io/kling-v4-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/api-keys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}
