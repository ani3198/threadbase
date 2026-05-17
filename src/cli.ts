#!/usr/bin/env node

import process from "node:process";

import { runInit } from "./init.js";
import { firstContextBootstrapPrompt } from "./templates.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];
  const force = args.includes("--force");
  const local = args.includes("--local");
  const help = args.includes("--help") || args.includes("-h");

  if (help || !command) {
    printHelp();
    process.exit(help ? 0 : 1);
  }

  if (command !== "init") {
    console.error(`Unknown command: ${command}`);
    printHelp();
    process.exit(1);
  }

  const result = await runInit({
    cwd: process.cwd(),
    force,
    local
  });

  console.log("Threadbase initialized.");
  console.log(`Directories ensured: ${result.directoriesEnsured.length}`);
  console.log(`Files created: ${result.created.length}`);
  console.log(`Files merged: ${result.merged.length}`);
  console.log(`Files overwritten: ${result.overwritten.length}`);
  console.log(`Files skipped: ${result.skipped.length}`);

  if (local) {
    console.log(`.gitignore created: ${result.gitignoreCreated ? "yes" : "no"}`);
    console.log(`.gitignore updated: ${result.gitignoreUpdated ? "yes" : "no"}`);
    console.log(`.gitignore entries added: ${result.gitignoreEntriesAdded.length}`);
  }

  if (result.created.length > 0) {
    console.log("");
    console.log("Created:");
    for (const item of result.created) {
      console.log(`- ${item}`);
    }
  }

  if (result.merged.length > 0) {
    console.log("");
    console.log("Merged into existing files:");
    for (const item of result.merged) {
      console.log(`- ${item}`);
    }
  }

  if (result.overwritten.length > 0) {
    console.log("");
    console.log("Overwritten:");
    for (const item of result.overwritten) {
      console.log(`- ${item}`);
    }
  }

  if (result.skipped.length > 0) {
    console.log("");
    console.log("Skipped existing files:");
    for (const item of result.skipped) {
      console.log(`- ${item}`);
    }
  }

  if (local && result.gitignoreEntriesAdded.length > 0) {
    console.log("");
    console.log("Added to .gitignore:");
    for (const item of result.gitignoreEntriesAdded) {
      console.log(`- ${item}`);
    }
  }

  console.log("");
  console.log("Bootstrap prompt for your agent:");
  console.log(firstContextBootstrapPrompt);
}

function printHelp(): void {
  console.log(`Threadbase

Usage:
  threadbase init [--force] [--local]

Commands:
  init        Create the Threadbase repository structure in the current directory

Options:
  --force     Overwrite Threadbase-managed starter files
  --local     Add Threadbase-managed paths to .gitignore
  -h, --help  Show help
`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`threadbase failed: ${message}`);
  process.exit(1);
});
