# SaaS App

A production-ready Next.js 15 (App Router + TypeScript) starter, structured
the way a SaaS startup would organize a real product codebase.

## Stack

- **Next.js 15** (App Router, Route Handlers, Server & Client Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** + **shadcn/ui** (Radix primitives, CVA variants)
- **TanStack React Query** for server-state management
- **Zod** for schema validation (shared between forms and API routes)
- **React Hook Form** (+ `@hookform/resolvers`) for forms
- **Recharts** for data visualization
- **Framer Motion** for animation
- **ESLint 9** (flat config) + **Prettier** (with Tailwind class sorting)

## Folder structure

```
app/                  Routes, layouts, route handlers (App Router)
  (dashboard)/         Route group for authenticated/dashboard pages
  api/                 Route handlers (REST-ish API used by the demo)
  providers.tsx        App-wide client providers (React Query, etc.)
components/
  ui/                  Generic, unopinionated shadcn/ui primitives
  shared/              App-wide composed components (Navbar, PageHeader)
features/
  subscriptions/       Example feature module, self-contained:
    api/                 Fetch functions calling the API layer
    components/          Feature-specific UI
    hooks/               React Query hooks for this feature
    schemas/             Zod schemas (forms + API validation)
    types/               Feature-local TypeScript types
hooks/                 App-wide, feature-agnostic hooks
lib/                   Cross-cutting singletons/config (query client, cn, constants)
services/              Infrastructure clients (API client wrapper)
types/                 App-wide shared types
utils/                 Pure, stateless helper functions
styles/                Global CSS and design tokens
```

### Why feature-based?

Each feature under `features/*` owns its full vertical slice — types, Zod
schemas, API calls, React Query hooks, and UI — so a feature can be
understood, tested, or removed without hunting across the codebase. Only
truly generic, reusable code lives in `components/ui`, `hooks`, `lib`,
`services`, `types`, and `utils`.

## Absolute imports

All imports use the `@/` alias configured in `tsconfig.json`:

```ts
import { Button } from "@/components/ui/button";
import { useSubscriptions } from "@/features/subscriptions";
import { cn } from "@/lib/utils";
```

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

Then open http://localhost:3000 and go to **Dashboard** to see the
subscriptions feature: it fetches from `/api/subscriptions` and
`/api/revenue` (backed by an in-memory store for demo purposes — swap
`features/subscriptions/api/subscriptions.store.ts` for a real database
layer in production).

## Scripts

| Command                | Description                              |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Start the dev server                     |
| `npm run build`         | Production build                         |
| `npm run start`         | Run the production build                 |
| `npm run lint`          | Lint with ESLint                         |
| `npm run lint:fix`      | Lint and auto-fix                        |
| `npm run format`        | Format with Prettier                     |
| `npm run format:check`  | Check formatting without writing         |
| `npm run typecheck`     | Run the TypeScript compiler (no emit)    |

## Adding a new feature

1. Create `features/<name>/` with `api/`, `components/`, `hooks/`,
   `schemas/`, `types/` as needed (not every feature needs all five).
2. Define the Zod schema first — it becomes the single source of truth
   for both form validation and API route validation.
3. Add API route handlers under `app/api/<name>/route.ts` if the feature
   needs its own backend endpoint.
4. Export the feature's public surface from `features/<name>/index.ts`.
5. Compose the feature's components into a route under `app/`.

## Adding a new shadcn/ui component

This project's `components/ui` primitives were generated in the standard
shadcn/ui style (see `components.json`). If you have the shadcn CLI
available, you can add more components the normal way:

```bash
npx shadcn@latest add <component>
```

Otherwise, copy a component's source from https://ui.shadcn.com/docs/components
into `components/ui/`, since they're plain, dependency-light React files.
