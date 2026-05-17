---
id: issue-no-regenerate-command
type: issue
created_at: 2026-05-17T12:00:00Z
summary: Context regeneration currently depends on agent behavior because there is no dedicated CLI regenerate command in V1.
---

## Context

Threadbase relies on agents to create or refresh `.ai/generated/context.md` based on repo state and memory files.

## Details

This is acceptable in V1 because the product is positioned as repo conventions plus agent instructions rather than a full workflow engine. However, it means consistency still depends on whether the active agent follows the provided rules and prompt.
