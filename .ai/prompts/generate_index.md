# Generate Threadbase Index

You are generating `.ai/generated/index.md` for this repository.

## Goal

Create a compact file-routing index that helps agents find the right files quickly without loading all project memory into active context.

## Inputs

Read:

- `.ai/memory/decisions/`
- `.ai/memory/changes/`
- `.ai/memory/requirements/`
- `.ai/memory/issues/`

If those memory folders are still empty, inspect the repository directly.

Use sources such as:

- README files
- package manifests
- configuration files
- source directories
- docs and design notes

## Output Rules

- Write to `.ai/generated/index.md`.
- Use YAML frontmatter with:
  - `generated_at`
  - `source_file_count`
- Read `.ai/config.yml` first and honor any index or context size limits defined there.
- Keep this file path-heavy and concise.
- Target roughly 200-500 words and stay under 80 lines unless the repo genuinely requires more.
- Prefer relative file paths and one-line descriptions.
- Keep each section to at most 3-5 bullets.
- Focus on where to look, not on retelling all history.

## Required Sections

1. Repo Hotspots
2. Memory Hotspots
3. Task Routing
4. Active Watchouts
