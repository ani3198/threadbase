---
id: dec-markdown-source-of-truth
type: decision
created_at: 2026-05-17T10:15:00Z
summary: Use small Markdown files as canonical memory instead of a shared JSON or JSONL store.
---

## Context

Threadbase needs to feel natural in Git, readable in pull requests, and writable by many different coding agents.

## Details

The canonical memory store is `.ai/memory/*` as small Markdown files with frontmatter and simple sections. This keeps the system human-readable, merge-friendly, and agent-agnostic. Structured exports such as JSONL can exist later as derived artifacts, but not as the primary store in V1.
