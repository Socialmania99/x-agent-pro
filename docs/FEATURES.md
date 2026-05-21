# Features

## Multi-Modal Input

### Text paste
Paste any text content: articles, research papers, product descriptions, news, raw notes, competitor analysis, data summaries. The AI extracts the most relevant facts, angles, and data points to use as context for post generation.

### Image upload
Upload JPG, PNG, WebP, or GIF images. Claude's vision model reads the image and extracts all relevant content — text in the image, visual context, themes, data from charts, product details from screenshots. This context flows into post generation automatically.

### File upload (drag and drop)
Drop TXT, MD, CSV, or JSON files. The app reads them as text and adds the content to your generation context. Useful for dumping meeting notes, spreadsheet data, or long research documents.

### PDF workaround
PDFs can't be read directly in the browser. Workaround: open the PDF → Ctrl+A (select all) → Ctrl+C (copy) → paste into the text box. The content is identical.

---

## Style Profile

### Voice guide
Write a description of your posting style. The more specific the better:
- Sentence length preference (short and punchy? long and analytical?)
- Tone (skeptical? earnest? sarcastic? authoritative?)
- Topics you focus on
- Things you never do (no emojis? no corporate speak?)
- How you typically start and end posts

### @Username style analysis
1. Go to any public X profile
2. Copy 10–30 of their posts (paste them into a text editor to collect)
3. Paste into the Style analysis box
4. Click "Analyze style DNA"

The AI extracts their writing patterns — sentence rhythm, vocabulary, hook strategy, tone — and generates a Style DNA profile. Your generated posts will then be original content that follows similar patterns, not copies.

### Natural writing mode
When enabled, the generation prompt includes specific instructions to:
- Vary sentence length (mix short 3–6 word sentences with longer 15–25 word ones)
- Use contractions naturally throughout
- Allow conjunction-started sentences (And, But, So)
- Remove AI-typical filler phrases (Moreover, Furthermore, It's worth noting)
- Write with direct, confident claims rather than hedged language
- Maintain consistent single-person perspective

---

## Post Generation

### Signal focus options
- **Balanced** — optimises for all positive signals together
- **Follow-optimized** — prioritises content that demonstrates unique expertise, driving P(follow_author)
- **Reply-optimized** — prioritises non-obvious claims that invite responses
- **Repost-optimized** — prioritises insights so useful that readers want their audience to see them

### Format options
- **Mix** — AI decides between singles and threads based on topic depth
- **Singles only** — all posts ≤270 chars, standalone
- **Threads only** — all posts are multi-tweet chains (2–4 replies each)

### Why rationale
Every generated post includes a rationale section explaining:
- Why it should drive replies (P(reply))
- Why it should drive follows (P(follow_author))
- Why it should drive reposts (P(repost))

This helps you evaluate whether the post is actually optimised for your goal.

---

## Posting

### Copy + paste (always available)
Copy the full post text (including thread tweets) to clipboard. Paste manually on X.

### Tweet intent (no server needed)
Opens `twitter.com/intent/tweet` with your post pre-filled. One click to confirm and post on X. Works in any browser without any server setup.

### Direct posting via API (server mode)
When the server is running with X API keys configured, the "Post to X" button sends the post directly to X via the API. Supports single tweets and threads (auto-constructs reply chain).

### Scheduling (server mode)
POST to `/api/schedule` with a `postAt` timestamp (ISO 8601). The server queues the post and fires it at the specified time. Designed for the optimal posting windows: Tuesday–Thursday 8–10 AM and 6–8 PM in your audience's timezone.

---

## Dashboard

Real-time session metrics:
- Posts generated
- Sources loaded
- Style profiles analysed
- Copy/tweet actions taken

Algorithm signal reference table with weights and strategies. Natural writing techniques summary. Full input pipeline explanation.
