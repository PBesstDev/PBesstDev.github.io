# PBesstDev Computer Science ePortfolio

A React + Vite ePortfolio styled after `StudyApp` and structured around the SNHU Computer Science Capstone requirements.

## Quick Start

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages (`pbesstdev.github.io`)

1. Push this project to your `pbesstdev.github.io` repository.
2. Run:
   ```bash
   npm run deploy
   ```
3. In your repository on GitHub, open **Settings → Pages** and set the source branch to **`gh-pages`** (root).

## Wiring Up the AI Chat Drawer

Open `src/components/AiChatDrawer.jsx` and set `CHAT_API_URL` to your backend endpoint (for example, a Cloudflare Worker proxy or a Cloudflare Tunnel pointing to Ollama on your Mini-PC).

When `CHAT_API_URL` is left empty (`''`), the chat drawer runs in a built-in local demo mode so visitors can still test the interface without errors.
