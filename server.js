/**
 * X Agent Pro — Backend Server
 * Handles:
 *  - Serving the static dashboard
 *  - Proxying Claude API calls (keeps API key server-side)
 *  - X (Twitter) API v2 posting via OAuth 1.0a
 */

require('dotenv').config();
const express    = require('express');
const path       = require('path');
const { TwitterApi } = require('twitter-api-v2');
const Anthropic  = require('@anthropic-ai/sdk');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

/* ─────────────────────────────────────
   CLIENTS
───────────────────────────────────── */
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const xClient = new TwitterApi({
  appKey:            process.env.X_API_KEY,
  appSecret:         process.env.X_API_SECRET,
  accessToken:       process.env.X_ACCESS_TOKEN,
  accessSecret:      process.env.X_ACCESS_SECRET,
});

const xWrite = xClient.readWrite;

/* ─────────────────────────────────────
   HEALTH CHECK
───────────────────────────────────── */
app.get('/api/health', (req, res) => {
  res.json({
    status:     'online',
    anthropic:  !!process.env.ANTHROPIC_API_KEY,
    x_api:      !!(process.env.X_API_KEY && process.env.X_ACCESS_TOKEN),
    timestamp:  new Date().toISOString(),
  });
});

/* ─────────────────────────────────────
   CLAUDE API PROXY
   Keeps API key server-side.
   Forwards the full messages payload.
───────────────────────────────────── */
app.post('/api/claude', async (req, res) => {
  try {
    const { model, max_tokens, system, messages } = req.body;

    const response = await anthropic.messages.create({
      model:      model      || 'claude-sonnet-4-20250514',
      max_tokens: max_tokens || 1000,
      system,
      messages,
    });

    res.json(response);
  } catch (err) {
    console.error('[Claude API]', err.message);
    res.status(500).json({ error: { message: err.message } });
  }
});

/* ─────────────────────────────────────
   TWEET — single post
───────────────────────────────────── */
app.post('/api/tweet', async (req, res) => {
  try {
    const { text, thread } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Tweet text is required' });
    }

    /* Single tweet */
    if (!thread || !thread.length) {
      const tweet = await xWrite.v2.tweet(text.substring(0, 280));
      return res.json({ id: tweet.data.id, text: tweet.data.text });
    }

    /* Thread — reply chain */
    const tweets = [text.substring(0, 280), ...thread.map(t => t.substring(0, 280))];
    let lastId = null;
    const posted = [];

    for (const tweetText of tweets) {
      const payload = lastId
        ? { text: tweetText, reply: { in_reply_to_tweet_id: lastId } }
        : { text: tweetText };

      const result = await xWrite.v2.tweet(payload);
      lastId = result.data.id;
      posted.push({ id: result.data.id, text: result.data.text });
    }

    return res.json({ id: posted[0].id, thread: posted });
  } catch (err) {
    console.error('[Tweet API]', err.message);
    res.status(500).json({ error: err.message || 'Failed to post tweet' });
  }
});

/* ─────────────────────────────────────
   SCHEDULE — post at a future time
   Simple in-memory queue (use a DB
   like SQLite for production).
───────────────────────────────────── */
const queue = [];

app.post('/api/schedule', (req, res) => {
  const { text, thread, postAt } = req.body;
  if (!text || !postAt) return res.status(400).json({ error: 'text and postAt required' });

  const delay = new Date(postAt).getTime() - Date.now();
  if (delay < 0)    return res.status(400).json({ error: 'postAt must be in the future' });
  if (delay > 7 * 24 * 60 * 60 * 1000) return res.status(400).json({ error: 'Max 7 days ahead' });

  const job = { id: Date.now(), text, thread, postAt, status: 'scheduled' };
  queue.push(job);

  setTimeout(async () => {
    try {
      await fetch(`http://localhost:${PORT}/api/tweet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, thread }),
      });
      job.status = 'posted';
      console.log('[Scheduler] Posted job', job.id);
    } catch (e) {
      job.status = 'failed';
      console.error('[Scheduler] Failed job', job.id, e.message);
    }
  }, delay);

  res.json({ success: true, job });
});

app.get('/api/queue', (req, res) => res.json({ queue }));

/* ─────────────────────────────────────
   CATCH-ALL → index.html
───────────────────────────────────── */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* ─────────────────────────────────────
   START
───────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n⬡ X Agent Pro running at http://localhost:${PORT}`);
  console.log(`  Anthropic API : ${process.env.ANTHROPIC_API_KEY ? '✓ configured' : '✗ missing ANTHROPIC_API_KEY'}`);
  console.log(`  X API         : ${process.env.X_API_KEY ? '✓ configured' : '✗ missing X_API_KEY (optional)'}\n`);
});
