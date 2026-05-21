# X Algorithm — Deep Dive

Source: `github.com/xai-org/x-algorithm`

## Four main components

1. **Home Mixer** — orchestration layer
2. **Thunder** — in-network post retrieval (real-time, followed accounts)
3. **Phoenix** — ML ranking model (Grok-based transformer)
4. **Candidate Pipeline** — discovery framework

## Scoring formula

```
Final Score = Σ (weight_i × P(action_i))
```

Phoenix predicts probabilities for 14 user actions, multiplies each by a learned weight, and sums them. Positive actions push score up; negative actions push it down.

## The 14 signals

| Signal | Direction | Weight | What drives it |
|---|---|---|---|
| `follow_author` | ↑ | Very High | Unique expertise, perspective others lack |
| `reply` | ↑ | High | Non-obvious claim, invites disagreement |
| `repost` | ↑ | High | Useful, novel, validating content |
| `dwell` | ↑ | Medium | Narrative, layered info, non-obvious payoff |
| `favorite` | ↑ | Medium | Emotional resonance, validation |
| `click` | ↑ | Medium | Curiosity about the author |
| `video_playback_50` | ↑ | Medium | Video watching past 50% |
| `profile_click` | ↑ | Medium | Interest in seeing more |
| `not_interested` | ↓ | High Penalty | Off-topic, bait-and-switch, low quality |
| `mute_author` | ↓ | High Penalty | Repetitive, over-promotional |
| `block_author` | ↓ | Very High Penalty | Spammy, aggressive |
| `report` | ↓ | Severe | Immediately tanks distribution |
| `negative_feedback` | ↓ | Medium Penalty | User dismisses content |
| `hide_reply` | ↓ | Low Penalty | Low-quality replies |

## Key architectural insights

### No hand-engineered features
Phoenix's Grok-based transformer learns relevance entirely from engagement history. What you liked, replied to, shared, and dwelled on. This means hashtags add zero signal — the model ignores them.

### Consistency trains the model
Topic + style consistency trains Phoenix to match your content to users with compatible engagement histories. Inconsistency confuses matching.

### Author Diversity Scorer
Attenuates score each time the algorithm has already shown one of your posts to the same user in the same session. Burst-posting actively hurts per-post distribution. Space posts 4+ hours apart.

### Thunder vs Phoenix
- **Thunder** = in-network, near-real-time, serves followed accounts
- **Phoenix** = out-of-network (For You), ML discovery from global corpus

Your first-hour in-network engagement rate (from Thunder) directly determines whether Phoenix serves you to new audiences. Post when your most engaged followers are active.

## Optimal posting times

General: Tuesday–Thursday, 8–10 AM or 6–8 PM in your audience's primary timezone.
Specific: Check X Analytics → Audience tab → When your followers are online.
