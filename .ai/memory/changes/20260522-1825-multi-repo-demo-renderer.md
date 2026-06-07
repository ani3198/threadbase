---
id: chg-multi-repo-demo-renderer
type: change
created_at: 2026-05-22T18:25:00+05:30
summary: The LinkedIn demo renderer now supports real multi-repo Threadbase demos, including first-session bootstrap and memory-backed flows in the same asset.
---

## Context

The earlier demo asset was strong for showing setup, but it did not prove how Threadbase looks inside real projects with different maturity levels. For launch and social sharing, a stronger demo needed to show both a repo that only has generated context so far and a repo with actual tracked decisions and changes.

## Details

The renderer script now accepts repeated `--repo-path` arguments and builds a combined GIF from multiple Threadbase-enabled repositories. The sequence was simplified to focus on the most useful proof points: one-time `threadbase init`, a first-session context generated from a real repo with zero memory files, real decision/change memory files in `emgpt`, a derived context frame that shows what the next agent actually reads, and a final cross-agent/team handoff frame. The current social asset uses `emalpha_user_interface` and `emgpt` as the concrete example repos, and the canonical README-facing demo file `assets/threadbase-demo.gif` was synced to that new render.
