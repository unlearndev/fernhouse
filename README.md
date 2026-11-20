# Fernhouse

An online shop for house plants, built as the demo project for the Unlearn course "7 Ways to Make Your Coding Agent Follow Your Rules". Customers browse plants, add them to a basket, check out and track their orders.

React and TypeScript on Vite, with a small JSON API mounted on Vite's dev server (`server/`). Data is in memory.

```bash
npm install
npm run dev        # http://localhost:5173
npm test
npm run lint
npm run typecheck
npm run check      # lint, type check and test
```

Each lesson starts from a tag (`lesson-01-start`, `lesson-02-start`, …). To start from one:

```bash
git switch -C main lesson-03-start
```
