# AGENTS.md

This file provides guidance to coding agents working with code in this repository.

## Project overview

Fernhouse is an online shop for house plants. Customers browse plants, add them to a basket, check out and track their orders. It's a React single-page app with a small JSON API.

## Tech stack

- React 19 with TypeScript
- Vite for the dev server and build
- Zod for validation
- Vitest for tests
- ESLint with typescript-eslint

## Commands

- `npm run dev`: start the app and the API on http://localhost:5173
- `npm test`: run the tests
- `npm run lint`: run ESLint
- `npm run typecheck`: run the TypeScript compiler
- `npm run check`: lint, type check and test

## Project structure

- `src/pages/`: one component per page
- `src/components/`: reusable components
- `src/components/ui/`: shared UI components like Button and Field
- `src/api/`: functions that call the API
- `src/hooks/`: custom React hooks
- `src/utils/`: helper functions
- `src/schemas/`: Zod schemas
- `server/`: the JSON API and its in-memory data
- `tests/`: Vitest tests

## Code style

- Use TypeScript for all new code.
- Use functional components and hooks.
- Use named exports.
- Keep components small and focused.
- Use descriptive variable names.
- Prefer `const` over `let`.
- Follow the existing patterns in the codebase.
- Write tests for new utility functions.

## Notes

- Prices are stored in pennies.
- The signed-in customer is hard-coded as `c1` for now.
- Before you finish, run `npm run check` and fix any errors in the files you changed.
