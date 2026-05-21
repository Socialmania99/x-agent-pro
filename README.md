# ⬡ X Agent Pro

**Algorithm-optimized X (Twitter) content agent** — multi-modal input, @username style analysis, natural writing, one-click post generation.

Built on the open-sourced X For You feed algorithm (`github.com/xai-org/x-algorithm`) and Claude AI.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Multi-modal input** | Paste text, upload images (Claude vision), drop TXT/MD/CSV files |
| **@Username style analysis** | Paste any public account's posts → AI extracts style DNA → generates original content in a similar pattern |
| **Algorithm-optimized** | Targets all 14 X algorithm signals: `follow_author`, `reply`, `repost`, `dwell`, `click`, + avoids penalty signals |
| **Natural writing mode** | Removes AI clichés, varies sentence rhythm, uses contractions, sounds human |
| **Auto-posting** | Posts directly to X via API v2 + OAuth 1.0a (server mode) |
| **Scheduler** | Queue posts for optimal times (Tuesday–Thursday 8–10 AM or 6–8 PM) |
| **Dark / Light theme** | Full Galxe-inspired dark and light dashboard |
| **Voice memory** | LocalStorage preserves your voice guide across sessions |

---

## 🚀 Quick Start

### Option A — Browser only (no server, no X posting)
Just open `public/index.html` in your browser. Generation works directly via the Anthropic API. No installation needed.

### Option B — Full server (recommended, enables X auto-posting)

**Requirements:** Node.js ≥ 18

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/x-agent-pro.git
cd x-agent-pro

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your API keys (see Setup section below)

# 4. Start the server
npm start
# → http://localhost:3000
```

---

## 🔑 Setup

### Anthropic API Key (required)

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Add to `.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

### X (Twitter) API Keys (optional — only needed for auto-posting)

1. Go to [developer.x.com](https://developer.x.com)
2. Create a project and app
3. Set permissions to **"Read and Write"**
4. Generate Access Token & Secret
5. Add to `.env`:
   ```
   X_API_KEY=...
   X_API_SECRET=...
   X_ACCESS_TOKEN=...
   X_ACCESS_SECRET=...
   ```

> **Without X API keys:** Use "Open X" button — it opens twitter.com/intent/tweet with your post pre-filled (one click to confirm).

---

## 📁 Project Structure

```
x-agent-pro/
├── public/
│   └── index.html          # Full dashboard (standalone, works without server)
├── server.js               # Express server — Claude proxy + X API poster
├── package.json
├── .env.example            # Copy to .env and fill in keys
├── .gitignore
├── README.md
└── docs/
    ├── ALGORITHM.md        # X algorithm deep-dive (14 signals)
    ├── FEATURES.md         # Full feature documentation
    └── SETUP.md            # Detailed setup guide
```

---

## 🧠 How the Algorithm Optimization Works

The X For You feed computes a score for every candidate post:

```
Final Score = Σ (weight_i × P(action_i))
```

The agent optimizes for the highest-weight positive signals:

| Signal | Weight | How to trigger |
|---|---|---|
| `follow_author` | ⬆⬆⬆⬆ VERY HIGH | Demonstrate unique expertise that's hard to find elsewhere |
| `reply` | ⬆⬆⬆ HIGH | Make a non-obvious claim that invites disagreement or build-on |
| `repost` | ⬆⬆⬆ HIGH | Create insight so useful people want their followers to see it |
| `dwell` | ⬆⬆ MEDIUM | Narrative structure with a non-obvious payoff |
| `favorite` | ⬆ MEDIUM | Emotional resonance or validation |

And avoids penalty signals: `not_interested`, `mute_author`, `block_author`, `report`.

**Key findings from the source code:**
- The Grok transformer learns relevance entirely from engagement history — no hand-engineered features
- Topic consistency trains the model to show your content to the right audience
- **Author Diversity Scorer** penalises burst-posting — space posts 4+ hours apart
- First-hour in-network engagement determines out-of-network (For You) distribution

---

## 📋 Workflow Guide

### 1. Add Sources
- Paste articles, research, product info, or raw notes
- Upload images — Claude reads them via vision and extracts context
- Drop text files (TXT, MD, CSV)

### 2. Set Your Style
- Write a voice guide describing your tone and what you never do
- Optionally paste posts from any public @username → AI extracts style DNA
- Enable **Natural Writing Mode** for human-sounding output

### 3. Generate
- Enter a topic or angle
- Choose post count (3–10), format (singles/threads/mix), signal focus
- Click **Generate posts — one click** (or press Enter)

### 4. Review & Post
- Review each generated post with its signal rationale
- Copy text → paste on X manually
- Or click **Post to X** (server mode) for direct posting
- Or **Open X** for pre-filled tweet intent

---

## 🛡️ Usage Guidelines

- **Always review posts** before publishing — maintain a human approval gate
- **Comply with X automation rules** — do not spam or post deceptive content
- **Quality over quantity** — Author Diversity Scorer penalises burst-posting
- Space posts at least 4 hours apart for optimal per-post distribution
- This tool generates content ideas — you remain responsible for what you publish

---

## 🔧 API Endpoints (server mode)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server status + key detection |
| POST | `/api/claude` | Claude API proxy (keeps key server-side) |
| POST | `/api/tweet` | Post tweet or thread to X |
| POST | `/api/schedule` | Schedule a tweet for a future time |
| GET | `/api/queue` | View scheduled tweet queue |

### POST `/api/tweet` body
```json
{
  "text": "Your tweet text (max 270 chars recommended)",
  "thread": ["Reply 2 text", "Reply 3 text"]
}
```

### POST `/api/schedule` body
```json
{
  "text": "Scheduled tweet text",
  "thread": ["Reply 2"],
  "postAt": "2025-06-15T09:00:00.000Z"
}
```

---

## 🌐 Deployment

### Local (default)
```bash
npm start
```

### Railway / Render / Fly.io
1. Push to GitHub
2. Connect repo to your hosting provider
3. Set environment variables in the dashboard
4. Deploy

### Environment variables needed in production:
```
ANTHROPIC_API_KEY
X_API_KEY
X_API_SECRET
X_ACCESS_TOKEN
X_ACCESS_SECRET
PORT (optional, defaults to 3000)
```

---

## 🛠️ Development

```bash
# Hot reload during development
npm run dev

# Manual testing
curl http://localhost:3000/api/health
```

---

## 📚 References

- [X Algorithm Source Code](https://github.com/xai-org/x-algorithm)
- [Anthropic Claude API](https://docs.anthropic.com)
- [X API v2 Docs](https://developer.x.com/en/docs/twitter-api)
- [twitter-api-v2 npm package](https://github.com/PLhery/node-twitter-api-v2)

---

## 📄 License

MIT — free to use, modify, and distribute.
