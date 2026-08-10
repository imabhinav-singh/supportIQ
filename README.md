# SaaS App

An enterprise AI-powered customer support platform — dashboard, tickets,
customers, agents, analytics, AI insights, and an AI assistant — built as
a production-shaped Next.js 15 reference app. Every screen is fully wired
end to end (real forms, real state, real navigation); the only thing
that's mocked is the backend, so the whole thing runs with zero setup.

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000. The marketing pages and `/design-system` work
immediately; the dashboard (`/dashboard`, `/tickets`, etc.) redirects to
`/login` until you configure Supabase — see [Authentication](#authentication).

---

## Contents

- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Decisions made, and why](#decisions-made-and-why)
- [Feature tour](#feature-tour)
- [Authentication](#authentication)
- [Mock data](#mock-data)
- [Performance & accessibility](#performance--accessibility)
- [Scripts](#scripts)
- [Extending the app](#extending-the-app)

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 15** (App Router) | Server Components by default, file-based layouts/loading states, route handlers, middleware — one framework for the whole stack |
| Language | **TypeScript**, strict mode | Every data model (tickets, customers, agents) is shared between mock generators, forms, and UI — strict types catch drift immediately |
| Styling | **Tailwind CSS** + **shadcn/ui** (Radix primitives) | Utility CSS for velocity, Radix for accessible unstyled behavior (focus trap, keyboard nav, ARIA) under our own design tokens |
| Server state | **TanStack React Query** | Cache, refetch, and mutation state for the one feature with a real API round-trip (subscriptions/billing) |
| Table state | **TanStack Table** | Headless sorting/filtering/pagination/row-selection for the tickets data grid |
| Forms | **React Hook Form** + **Zod** | Every editable field in the app — auth, ticket properties, tags, replies, settings — is a validated RHF+Zod form, not an uncontrolled input |
| Charts | **Recharts** | Area/line/bar/scatter charts across the dashboard and analytics pages; the heat map is a scatter plot with a custom cell shape (Recharts has no native heatmap) |
| Animation | **Framer Motion** | Page/element entrances, the sidebar's active-route indicator, expandable cards, streaming chat |
| Auth | **Supabase** (`@supabase/ssr`) | Cookie-based SSR sessions, Google/GitHub OAuth, email/password, all through one client library |
| Markdown | **react-markdown** + **remark-gfm** | Renders the AI Insights reports and AI Assistant replies with hand-styled components matching our dark theme (no Tailwind Typography plugin) |
| Fonts | **Inter Variable**, self-hosted (`@fontsource-variable/inter`) | No external font CDN request, no layout shift from a blocking Google Fonts call |
| Tooling | **ESLint 9** (flat config), **Prettier** (Tailwind class sorting) | Consistent formatting and lint rules enforced in `npm run lint`/`format` |

---

## Architecture

### Folder structure

```
app/                    Routes (App Router)
  (marketing)/           Public pages — Navbar chrome (/, /design-system)
  (auth)/                Login/signup — no chrome, centered card
  (dashboard)/            The product — sidebar chrome, auth-protected
  auth/                  OAuth/email callback route handler, error page
  api/                   Route handlers backing the subscriptions demo
  providers.tsx          App-wide client providers (React Query, Auth)
  layout.tsx             Root shell: fonts, global CSS, <Providers>

components/
  ui/                    Generic shadcn/ui primitives (Button, Card, Table,
                         Dialog, Sheet, Sidebar, Form, ...) — no business logic
  shared/                App-wide composed components (Navbar, PageHeader,
                         KpiCard, MarkdownContent, ChartSkeleton, ...)

features/                One folder per product feature. Each owns its
                         full vertical slice:
  <feature>/
    components/            Feature-specific UI
    data/                  Mock data generators/fixtures
    hooks/                 React Query hooks, if the feature fetches
    lib/                   Feature-local business logic (pure functions)
    schemas/               Zod schemas for this feature's forms
    types/                 Feature-local TypeScript types
    index.ts                Public barrel — the only thing other code imports

lib/                     Cross-cutting, app-wide code (not feature-specific)
  mock-data/               The single source of truth for customers/agents/tickets
  supabase/                Browser/server Supabase client factories
  prng.ts                  Seeded random generator used by every mock dataset
  nav-config.ts            Sidebar navigation config
  utils.ts, constants.ts, query-client.ts

hooks/                   App-wide, feature-agnostic hooks (useDebounce, ...)
services/                Infrastructure clients (the fetch wrapper for /api)
types/                   App-wide shared types (e.g. KpiMetric)
utils/                   Pure, stateless helpers (formatters, validators)
styles/                  Global CSS and design tokens
```

### Route groups own their own chrome

`app/layout.tsx` is a bare shell (fonts, global CSS, providers) — it
doesn't render a Navbar or sidebar. Each route group supplies its own:

- **`(marketing)`** renders the top `Navbar` (auth-aware: shows Log
  in/Sign up or Dashboard/Sign out depending on session state).
- **`(auth)`** renders nothing but a centered card — no distraction during
  sign-in.
- **`(dashboard)`** renders the collapsible sidebar + mobile drawer + the
  floating AI Assistant trigger, and is where every protected page lives.

This means adding a new public page vs. a new dashboard page is just a
matter of which folder it goes in — the chrome comes for free.

### Feature-based, not layer-based

Code is organized around **what it does** (`features/tickets`,
`features/analytics`) rather than **what kind of file it is**
(`components/`, `hooks/`, `types/` at the top level for everything). A
feature can be understood, tested, or deleted without hunting across the
codebase, and only genuinely generic, reusable code lives in the
top-level `components/ui`, `hooks`, `lib`, `services`, `types`, `utils`
folders. `features/tickets` is the largest example: it has its own
`detail/` sub-feature (the full ticket workspace at `/tickets/[id]`) with
its own components/schemas/context, nested one level deeper for the same
reason.

### Absolute imports

Everything imports via the `@/` alias (configured in `tsconfig.json`) —
no `../../../` chains:

```ts
import { Button } from "@/components/ui/button";
import { useSubscriptions } from "@/features/subscriptions";
import { MOCK_TICKETS } from "@/lib/mock-data";
```

---

## Decisions made, and why

**Mock data lives in `lib/mock-data`, not scattered per-feature.**
Early on, `features/support-dashboard` had its own small, hand-written
ticket array with its own parallel `TicketPriority`/`TicketStatus` types
— separate from the "real" 250-ticket dataset used everywhere else. That
kind of drift is exactly what a multi-session build tends to accumulate,
so it was consolidated: one generator (`lib/mock-data/tickets.ts`) is the
source of truth, and features that need "recent tickets" or "ticket
counts" derive them from it instead of keeping their own copy.

**All mock data is generated with a seeded PRNG, never `Math.random()`.**
(`lib/prng.ts`, a mulberry32 implementation.) Next.js renders once on the
server and once on the client during hydration; `Math.random()` would
produce different values in each environment and throw a hydration
mismatch. A seeded generator produces the identical sequence every time,
in every environment, and stays stable across rebuilds.

**Tickets carry both relational IDs and denormalized display strings.**
`Ticket.customerId`/`agentId` point at the real `Customer`/`Agent`
records, but `Ticket.customer`/`agent` also carry the plain display name.
A fully normalized model would be "more correct," but the ticket
table/detail UI was built expecting plain strings, and re-deriving a
lookup on every render for a demo dataset isn't worth the churn. Both are
populated from the same generation pass, so they can't drift.

**Recharts, not a heavier charting framework.** It's the most common
React charting library, has no built-in heatmap type — which is why the
analytics heat map is a `ScatterChart` with a custom cell `shape`, the
standard workaround — and its `ResponsiveContainer` needs real client
dimensions, which factored into the next decision:

**Charts are lazy-loaded, not eagerly bundled.** Every chart component is
wrapped in `next/dynamic({ ssr: false })` at the barrel-export level
(each chart-heavy feature has a small `components/lazy.tsx`), so pages
that import "the chart" from the feature's public barrel automatically
get the code-split version with zero changes at the call site. Confirmed
in the build output: `/analytics`'s own page bundle is 470 B because the
four charts it renders load on demand instead of shipping upfront.

**Server Components by default; "use client" only where interactivity
requires it.** The one place this got violated by accident:
`/ai-insights` became a Client Component because its data carried Lucide
icon *component references*, and passing a function across the
server→client boundary isn't allowed. Fixed by storing an icon **name**
string in the data and resolving it to a component inside the
(already-client) card — the page itself went back to being a Server
Component.

**Auth fails closed.** `middleware.ts` treats any failure — Supabase not
configured, a network error, an expired session — as "not authenticated"
and redirects protected routes to `/login`, rather than fail open and
risk exposing a page. There's also a second, server-side check in
`app/(dashboard)/layout.tsx` (defense in depth, matching Supabase's own
guidance) in case a route ever renders without middleware having run.

**One shared badge-variant map and one shared date formatter, not one
per component.** `PRIORITY_BADGE_VARIANT`/`STATUS_BADGE_VARIANT`
(`features/tickets/lib/badge-variants.ts`) and `formatDate`/
`formatDateTime` (`utils/formatters.ts`) were each reimplemented locally
in three-to-seven different components before being consolidated. Same
story for sentiment tone → icon/color (`SENTIMENT_TONE_CONFIG` in
`features/tickets/lib/sentiment.ts`).

**Components are named for what they render, consistently.** The ticket
detail workspace had four sections called `*-panel.tsx` and four called
`*-card.tsx` — but all eight render a `Card`. Standardized on `-card`
since that's what they actually are.

---

## Feature tour

### Design system (`/design-system`)

Dark-by-default theme (blue primary, purple accent, `0.75rem` radius,
soft layered shadows instead of harsh drop-shadows, one restrained
gradient utility reserved for hero surfaces). Every primitive in
`components/ui` is demoed live on this page: buttons, badges, alerts,
cards, inputs, dropdown menu, table, dialog, modal, and a working
collapsible sidebar preview.

### Enterprise sidebar

`components/shared/app-sidebar.tsx` (desktop, `lg`+ breakpoint) and
`mobile-sidebar.tsx` (a `Sheet` slide-over below that) cover Dashboard,
Tickets, Customers, Agents, Analytics, AI Insights, Knowledge Base, and
Settings (`lib/nav-config.ts`). Collapsible to an icon rail
(`⌘/Ctrl B` toggles it from anywhere), current route highlighted via
`aria-current="page"`, active-route indicator spring-animated with
Framer Motion, real signed-in user (name/email) and sign-out wired to
Supabase in the account menu.

### Support dashboard (`/dashboard`)

KPI cards (Total Tickets, Resolved Today, Avg. Response Time, Customer
Satisfaction), a ticket-volume line chart, category/priority breakdown
charts, a recent-tickets table, and an AI daily-insights panel — all
reading from the same 250-ticket mock dataset.

### Ticket management (`/tickets`)

A full data-grid built on **TanStack Table**: debounced global search,
multi-select Status/Priority/Agent filters, sortable columns (priority
sorts by severity rank, not alphabetically), bulk selection with a
contextual action bar, pagination, a sticky header over a bounded scroll
region, and responsive column hiding on narrow viewports. Per row: an
**AI Summary** modal and a **View details** link into the full workspace.

### Ticket detail (`/tickets/[id]`)

Statically pre-rendered for all 250 tickets (`generateStaticParams`).
Every editable section — customer info, status/priority/agent, tags,
conversation reply, internal notes, attachments (a real file picker) — is
a **React Hook Form + Zod** form, with state centralized in one React
context (`features/tickets/detail/context.tsx`) so, for example, clicking
"Use this reply" on the AI-suggested text can populate the conversation
composer without prop-drilling. A timeline panel is a read-only audit log
that grows automatically as you edit anything on the page.

### Analytics (`/analytics`)

CSAT, NPS, Resolution Time, First Response Time, and Average Messages as
KPI cards, plus an area chart (CSAT trend), a dual-axis line chart
(response vs. resolution time), a bar chart (sentiment distribution), and
a heat map (ticket volume by day × hour) built on `ScatterChart` with a
custom cell shape, since Recharts has no native heatmap type. The heat
map scrolls horizontally on narrow viewports rather than squeezing
illegibly — the same tradeoff GitHub's contribution graph makes.

### AI Insights (`/ai-insights`)

Six ChatGPT-report-style cards (Weekly Summary, Customer Pain Points, Top
Requested Features, Agent Performance Suggestions, High-Risk Customers,
Escalation Prediction), each with a confidence-score badge, a
markdown-rendered report body, and an expandable "Show full report"
toggle for long content.

### AI Assistant

A floating **Ask AI** button on every dashboard page opens a
ChatGPT-style panel: suggested prompts, word-by-word streamed responses
with a "thinking" pause and typing indicator, markdown + fenced code
blocks with a copy button — all backed by keyword-matched mock answers
that pull real numbers from the same ticket dataset (e.g. "unresolved
tickets" returns actual open/in-progress tickets sorted by priority), so
the assistant's answers stay consistent with the rest of the app.

---

## Authentication

Supabase (`@supabase/ssr` + `@supabase/supabase-js`) powers Google,
GitHub, and email/password sign-in. The app ships without real
credentials — you provide your own project.

**Setup:**

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env` and fill in `NEXT_PUBLIC_SUPABASE_URL`
   and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Project Settings → API).
3. In **Authentication → URL Configuration**, add
   `http://localhost:3000/auth/callback` (and your production URL) as a
   redirect URL.
4. In **Authentication → Providers**, enable Google and GitHub with each
   provider's OAuth client ID/secret.

**How it's wired up:**

- `lib/supabase/client.ts` / `server.ts` — browser/server client
  factories; both return `null` if env vars are missing so the rest of
  the app degrades gracefully instead of crashing.
- `middleware.ts` + `lib/supabase/middleware.ts` — refreshes the session
  on every request and enforces route protection for `/dashboard`,
  `/tickets`, `/customers`, `/agents`, `/analytics`, `/ai-insights`,
  `/knowledge-base`, `/settings`, `/billing` (fails closed — see
  [Decisions](#decisions-made-and-why)).
- `features/auth/context.tsx` — client-side `AuthProvider` tracking the
  live session via `onAuthStateChange`, so sign-out updates the UI
  instantly without a full reload; exposes the `loading` flag the Navbar
  uses to show a skeleton during the initial check.
- `app/auth/callback/route.ts` — exchanges an OAuth/email-confirmation
  code for a session, then redirects to `?next=` (default `/dashboard`).
- Visiting `/login` or `/signup` while already signed in redirects
  straight to `/dashboard`.

---

## Mock data

`lib/mock-data/` generates the app's entire dataset deterministically
(seeded PRNG — see [Decisions](#decisions-made-and-why)):

- **100 customers** — company name, contact, plan (Starter/Pro/Enterprise),
  seats, health score, account age
- **20 agents** — name, role, online/away/offline status
- **250 tickets** — linked to a random customer + agent (~12%
  unassigned), random priority/status/category (8 categories), a
  sentiment score skewed by priority/status, a stored mock AI summary
  paragraph, and `createdAt` spread uniformly across the last 90 days

`features/tickets/data/mock-tickets.ts` re-exports from here (a thin
adapter, kept so the ticket feature's internal imports didn't need to
change when the dataset was centralized). The Customers and Agents pages
read from the same source, including real per-customer ticket counts and
per-agent open-ticket counts.

---

## Performance & accessibility

- **Code splitting** — every chart (Recharts) and the AI Assistant panel
  (`react-markdown`) are lazy-loaded via `next/dynamic({ ssr: false })`
  with a matching `Skeleton` fallback, so their JS doesn't ship in a
  page's initial bundle.
- **Suspense / loading states** — every route has a `loading.tsx`
  matching its real layout (Next wraps each in a Suspense boundary
  automatically).
- **Memoization** — `React.memo` on the chat message bubble (streaming
  only replaces the in-progress message's object reference, so earlier
  bubbles skip re-rendering) and the AI Insights card.
- **Images** — `next.config.ts` serves AVIF/WebP. The app currently has
  no raster images (avatars are initials, matching Linear/Vercel-style
  dashboards); the config is ready for when one is added.
- **Accessibility** — `aria-sort` on sortable table headers, a
  skip-to-content link on every layout, `role="img"` + descriptive
  `aria-label` on every chart (SVG charts aren't otherwise announced to
  screen readers), a live region on the streaming chat, keyboard
  shortcut + visible focus rings on the sidebar, and `aria-label`s
  audited on every icon-only button.
- **React Query Devtools** are dev-only, code-split out of production
  entirely rather than merely hidden.

This sandbox has no headless browser to run an actual Lighthouse audit —
run `npx lighthouse http://localhost:3000/dashboard --view` yourself
after `npm run build && npm run start` to verify.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` / `lint:fix` | Lint with ESLint |
| `npm run format` / `format:check` | Format with Prettier |
| `npm run typecheck` | Run the TypeScript compiler (no emit) |

---

## Extending the app

**Add a feature:**

1. Create `features/<name>/` with `components/`, `data/`, `hooks/`,
   `lib/`, `schemas/`, `types/` as needed (not every feature needs all
   six).
2. Define the Zod schema first — it becomes the single source of truth
   for form validation (and API validation, if it has a route handler).
3. Export the feature's public surface from `features/<name>/index.ts`;
   nothing outside the feature should import from its internal files
   directly.
4. Compose the feature's components into a route under `app/`.

**Add a shadcn/ui component:** this project's `components/ui` primitives
follow the standard shadcn/ui style (see `components.json`). With the
CLI: `npx shadcn@latest add <component>`. Otherwise, copy a component's
source from https://ui.shadcn.com/docs/components into `components/ui/`
— they're plain, dependency-light React files.
