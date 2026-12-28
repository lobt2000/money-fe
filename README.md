# Money: client

Web client for Money, an e-wallet app where users register, pay each other by wallet number and chat about their payments.

**Stack:** Angular 21, Angular Material, TypeScript. Server: [money-be](https://github.com/lobt2000/money-be)

## Run it

Needs Node.js 22.12 or newer.

1. In `money-be`, run `npm install` and `npm run dev:local`. It starts the API with a temporary database and demo
   users, listed in `scripts/seed-data.ts` there.
2. Here, run `npm install` and `npm start`, then open <http://localhost:4200>.

The dev server forwards `/api` and `/ws` to `localhost:3000`, see `proxy.json`. The address of the production API is
in `src/environments/environment.prod.ts`.

| Command          | What it does                                       |
| ---------------- | -------------------------------------------------- |
| `npm run build`  | Production build in `dist/`                        |
| `npm test`       | Unit tests                                         |
| `npm run lint`   | ESLint, templates included                         |
| `npm run deploy` | Publishes to GitHub Pages. CI does this for `main` |

## Structure

- `src/app/core`: session, API services, interceptor, guards, live messages
- `src/app/pages`: one folder per page; `shell.ts` holds the navigation
- `src/app/shared`: pipes, validators, dialogs and small components
- `src/styles.scss`: theme and design tokens. Change colours and spacing here
