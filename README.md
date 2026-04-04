# Mraya9 (React + Vite)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from the example and fill your values:

```bash
copy .env.example .env
```

Required variables:

- `VITE_MANAGER_PHONE` (example: `+21693189888`)
- `VITE_CALLMEBOT_API_KEY` (your CallMeBot API key)

3. Start development server:

```bash
npm run dev
```

## Notes

- WhatsApp order sending is proxied through Vite at `/api/callmebot` to avoid browser CORS issues.
- After changing `vite.config.js` or `.env`, restart the dev server.
