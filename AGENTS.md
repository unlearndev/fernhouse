# AGENTS.md

Fernhouse is an online shop for house plants: a React app with a small JSON API in `server/`.

## Commands

- `npm run dev`: the app and the API on http://localhost:5173
- `npm run check`: lint, type check and test. Run it before you finish, and fix any errors in the files you changed.

## Rules

- Prices are stored in pennies.
- Never show customers exact stock numbers. If a plant has fewer than 5 left, show "Only a few left".
