# EduBot Studio

An interactive AI learning studio built with React, Vite, Express, and Tailwind CSS.

## Run Locally in Chrome

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
3. Start the full-stack dev server:
   ```bash
   npm run dev
   ```
4. Open **http://localhost:3000** in Chrome.

> Note: Do not open `index.html` directly via `file://`—always run `npm run dev` so Vite and the Express `/api/*` routes start together.

## Production Build

```bash
npm run build
NODE_ENV=production npm start
```
