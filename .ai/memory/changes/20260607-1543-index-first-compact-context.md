---
id: chg-index-first-compact-context
type: change
created_at: 2026-06-07T15:43:21+05:30
summary: Threadbase now supports a generated index-first workflow so agents can find the right files quickly without loading an ever-growing context file by default.
---

## Context

As repositories accumulate more decisions, changes, and issues, `.ai/generated/context.md` starts carrying too many responsibilities at once: summarizing project state and acting as a file-finding aid. That causes context bloat and unnecessary token usage.

## Details

Threadbase now introduces `.ai/generated/index.md` and `.ai/prompts/generate_index.md` as a compact routing layer. Agents are instructed to read the index first, open only the relevant memory or source files on demand, and use `.ai/generated/context.md` only when they need broader project state or recent cross-cutting context. The config, schema, adapter templates, and README were updated to make compact generated files the default model.
