#!/usr/bin/env bash
# Runs after every file your agent edits. ESLint fixes what it can, then anything
# it can't fix, and any type error, goes back to the agent to fix.
cd "$(dirname "$0")/.." || exit 0
file=$(jq -r '.tool_input.file_path // empty')
case "$file" in
  *.ts | *.tsx) npx eslint --fix "$file" >&2 || exit 2 ;;
  "") npx eslint --fix src >&2 || exit 2 ;; # no path: Codex sends a patch, so check all of src
  *) exit 0 ;;
esac
npx tsc --noEmit >&2 || exit 2
