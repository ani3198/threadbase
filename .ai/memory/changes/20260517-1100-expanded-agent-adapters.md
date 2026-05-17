---
id: chg-expanded-agent-adapters
type: change
created_at: 2026-05-17T11:00:00Z
summary: Expanded adapter coverage beyond Codex, Claude, Copilot, and Cursor.
---

## Context

The product promise is agent-agnostic project memory, so the generated adapter set needs to reflect the broader coding-agent ecosystem.

## Details

The CLI now generates adapter or rule files for Gemini, Continue, Windsurf, and Cline in addition to Codex, Claude, Copilot, and Cursor. Local mode also adds those adapter paths to `.gitignore`.
