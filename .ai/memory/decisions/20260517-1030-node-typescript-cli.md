---
id: dec-node-typescript-cli
type: decision
created_at: 2026-05-17T10:30:00Z
summary: Build the CLI in Node.js and TypeScript and distribute it through npm.
---

## Context

The first release needs a simple install story and a minimal implementation surface.

## Details

Threadbase uses a single-runtime Node.js and TypeScript CLI. The package is distributed through npm so the main install path is `npm install -g threadbase`, followed by `threadbase init` inside a project repository or agent workspace root.
