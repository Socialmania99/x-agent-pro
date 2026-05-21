# Detailed Setup Guide

## Prerequisites

- Node.js ≥ 18 — [nodejs.org](https://nodejs.org)
- npm ≥ 9 (comes with Node.js)
- Anthropic account — [console.anthropic.com](https://console.anthropic.com)
- X Developer account (optional) — [developer.x.com](https://developer.x.com)

---

## Step 1 — Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/x-agent-pro.git
cd x-agent-pro
npm install
```

---

## Step 2 — Get your Anthropic API key

1. Sign in to [console.anthropic.com](https://console.anthropic.com)
2. Go to **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-`)

---

## Step 3 — Get your X API keys (optional)

Only needed for one-click auto-posting. Skip if you prefer copy-paste.

1. Go to [developer.x.com](https://developer.x.com) and sign in
2. Click **+ Create Project**
3. Create an App inside the project
4. Under **User authentication settings**:
   - App permissions: **Read and Write**
   - Type: **Web App**
   - Callback URL: `http://localhost:3000` (or your domain)
5. Go to **Keys and Tokens**:
   - Copy **API Key** and **API Key Secret**
   - Under **Authentication Tokens**, generate **Access Token and Secret**
   - Make sure access level shows **Read and Write**

---

## Step 4 — Configure .env

```bash
cp .env.example .env
```

Open `.env` in any editor and fill in:

```env
ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE

# Only if you want auto-posting:
X_API_KEY=YOUR_X_API_KEY
X_API_SECRET=YOUR_X_API_SECRET
X_ACCESS_TOKEN=YOUR_ACCESS_TOKEN
X_ACCESS_SECRET=YOUR_ACCESS_SECRET
```

---

## Step 5 — Start

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see in the terminal:
```
⬡ X Agent Pro running at http://localhost:3000
  Anthropic API : ✓ configured
  X API         : ✓ configured
```

---

## Troubleshooting

### "Anthropic API : ✗ missing"
- Double-check `.env` has `ANTHROPIC_API_KEY=sk-ant-...`
- Make sure there are no spaces around the `=`
- Restart the server after editing `.env`

### "API error 401"
- Your Anthropic API key is invalid or expired
- Generate a new one at console.anthropic.com

### "X API : ✗ missing"
- You haven't set X API keys — this is optional. Use "Open X" button instead.

### Posts failing with "403 Forbidden" from X
- Your X app doesn't have Write permission
- Go to developer.x.com → your app → **User authentication settings** → change to Read and Write
- Regenerate your Access Token and Secret after changing permissions

### Port already in use
```bash
PORT=4000 npm start
```

---

## Running without the server (browser-only mode)

Just open `public/index.html` directly in your browser. The app calls the Anthropic API directly from the browser. No installation needed. X auto-posting won't work, but everything else will.
