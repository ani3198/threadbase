# Generate Threadbase Context

You are generating `.ai/generated/context.md` for this repository.

## Goal

Create a compact, information-dense project context that helps coding agents get oriented quickly.

## Inputs

Read all markdown files under:

- `.ai/memory/decisions/`
- `.ai/memory/changes/`
- `.ai/memory/requirements/`
- `.ai/memory/issues/`

Treat those files as the source of truth.

If those memory folders are still empty, inspect the repository directly to create the first context from scratch.

Use sources such as:

- README files
- package manifests
- configuration files
- source code
- docs and design notes

## Output Rules

- Write to `.ai/generated/context.md`.
- Read `.ai/config.yml` first and honor any context size limits defined there.
- Use YAML frontmatter with:
  - `generated_at`
  - `source_file_count`
- If no memory files exist yet, set `source_file_count: 0`.
- Keep the summary concise and architecture-focused.
- Treat `.ai/generated/context.md` as a compact operational summary, not as the full memory store.
- Assume `.ai/generated/index.md` handles file discovery, so this file should focus on current state, constraints, and high-signal recent context.
- Target roughly 400-800 words and stay under 120 lines unless the repo genuinely requires more.
- Keep each section to at most 3-5 bullets.
- Keep each bullet short and high-signal.
- Prefer one rollup bullet over a long chronological list.
- Omit stale or superseded detail that no longer changes current implementation choices.
- Prefer concrete implementation facts over vague prose.
- Mention contradictions or open questions plainly.

## Required Sections

1. Architecture
2. Current State
3. Constraints
4. Recent Changes
5. Important Decisions
6. Known Issues
