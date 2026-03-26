# Agora Voice Prototype

Simple browser-based Agora voice call demo using AgoraRTC SDK.

## Project structure

- `index.html` - UI + script import
- `main.js` - Agora RTC logic (join, leave, mute, logs)

## Prerequisites

- Node.js v16+ (recommended)
- npm

## Run locally

1. Clone this repo:

```bash
git clone <your-repo-url> agora-voice-prototype
cd agora-voice-prototype
```

2. Install dependencies (optional if only static serving):

```bash
npm install
```

3. Start local server:

- With Vite (if you used Vite template and have `package.json`):

```bash
npm run dev
```

- Or simple static server (no build step needed):

```bash
npx serve .
```

4. Open browser:

- Vite default: `http://localhost:5173`
- serve default: `http://localhost:3000`

5. Fill Agora credentials in the page:

- App ID
- Channel name (e.g. `room1`)
- Token (leave empty if your project allows tokenless testing)
- UID (optional, default 0)
  
<img width="4032" height="1290" alt="token" src="https://github.com/user-attachments/assets/a115aa1c-e633-4969-b055-951dfd8fb08c" />

<img width="2100" height="1578" alt="work" src="https://github.com/user-attachments/assets/aad05f25-3cdf-43ab-8eab-c860ff5ee401" />

6. Click `Join Call`, then `Mute / Unmute`, then `Leave Call`.

## Troubleshooting

- If you get `404` on `main.js`, confirm `index.html` and `main.js` are in same folder.
- If Agora imports fail, check network / CORS / using CDN path:

```js
import AgoraRTC from "https://esm.sh/agora-rtc-sdk-ng";
```

- Open browser DevTools console for errors.

## Notes

- Keep `appId` and `token` secret in production.
- For final deployment use a proper build step and secure token server.
