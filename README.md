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

## Design system

Dark mode is the default theme (`<html class="dark">` in `app/layout.tsx`).
A `.light` token block already exists in `styles/globals.css` for when a
theme toggle is added later.

- **Primary** — blue (`#3B82F6` / `hsl(217 91% 60%)`)
- **Accent** — purple (`hsl(262 83% 66%)`)
- **Radius** — `--radius: 0.75rem`, generous rounding across buttons, cards,
  inputs, dialogs, and dropdowns
- **Shadows** — soft, layered `shadow-soft` / `shadow-soft-lg` utilities
  (see `styles/globals.css`) instead of harsh drop shadows
- **Gradients** — a single restrained `bg-brand-gradient` utility, reserved
  for hero/callout surfaces only
- **Typography** — Inter Variable (self-hosted via `@fontsource-variable/inter`,
  no external font CDN at build or runtime), tight tracking on headings —
  aiming for the same restrained, high-contrast feel as Linear, Vercel, and
  Stripe's product UI

Visit `/design-system` after `npm run dev` for a live gallery of every
component below.

### Component library (`components/ui`)

| Component      | Notes                                                             |
| --------------- | ------------------------------------------------------------------ |
| `button.tsx`    | `default`, `accent`, `secondary`, `outline`, `ghost`, `link`, `destructive` variants |
| `card.tsx`      | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` |
| `table.tsx`     | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` |
| `input.tsx`     | Styled native input                                                |
| `label.tsx`     | Radix Label primitive                                              |
| `badge.tsx`     | `default`, `accent`, `secondary`, `success`, `warning`, `destructive`, `outline` |
| `alert.tsx`     | `Alert`, `AlertTitle`, `AlertDescription` — `info`/`success`/`warning`/`destructive` variants |
| `dropdown-menu.tsx` | Full Radix DropdownMenu wrapper (items, checkboxes, radio groups, submenus) |
| `dialog.tsx`    | Headless Radix Dialog primitives — use for custom overlay layouts  |
| `modal.tsx`     | Opinionated `Modal` composed on top of `Dialog` for confirm/action flows |
| `sidebar.tsx`   | `SidebarProvider`, `Sidebar`, `SidebarHeader/Content/Footer`, `SidebarNavItem`, collapsible |
| `form.tsx`      | shadcn Form bindings for React Hook Form                           |
| `skeleton.tsx`  | Loading placeholder                                                |

`Dialog` vs `Modal`: `Dialog` is the headless primitive (compose it however
you need); `Modal` is a ready-made wrapper for the common "confirm this
action" or "show a form in an overlay" case.

### Enterprise sidebar

`components/shared/app-sidebar.tsx` (desktop) and
`components/shared/mobile-sidebar.tsx` (mobile drawer) compose the
`Sidebar` primitives into the app's real navigation, covering Dashboard,
Tickets, Customers, Agents, Analytics, AI Insights, Knowledge Base, and
Settings (config lives in `lib/nav-config.ts`).

- **Responsive** — the full sidebar shows at the `lg` breakpoint and up;
  below that, `app/(dashboard)/layout.tsx` renders a compact top bar with
  a hamburger button that opens `MobileSidebar`, a slide-over built on the
  new `Sheet` component (`components/ui/sheet.tsx`)
- **Collapsible** — `SidebarToggle` collapses the desktop sidebar to an
  icon rail; state lives in `SidebarProvider` / `useSidebar()`
- **Animated** — Framer Motion drives the width transition, label
  fade/collapse, and a spring-animated active-route indicator; the mobile
  drawer slides in/out via `tailwindcss-animate`
- **Current page highlight** — `SidebarNavItem` compares against
  `usePathname()` and sets `aria-current="page"` on the active link
- **Keyboard accessible** — `⌘/Ctrl B` toggles the sidebar from anywhere;
  all nav items are real `<Link>`s with visible focus rings; the mobile
  drawer is a Radix Dialog under the hood, so it traps focus and closes
  on `Escape` for free

### Ticket management (`/tickets`)

`features/tickets/` is a full enterprise data-table example built on
**TanStack Table** (`@tanstack/react-table`):

- **Search** — debounced global filter across ID, subject, and customer
- **Filters** — multi-select Status / Priority / Agent dropdowns (Radix
  `DropdownMenuCheckboxItem`), each showing an active-filter count badge,
  plus a "Clear filters" reset
- **Sorting** — click any column header; Priority sorts by severity rank
  rather than alphabetically
- **Bulk selection** — header + per-row checkboxes; selecting any row swaps
  the toolbar for a bulk-action bar (Assign / Mark resolved / Delete)
- **Pagination** — page size selector (10/25/50) and first/prev/next/last
  controls, TanStack's built-in pagination row model
- **Sticky header** — the table body scrolls in a bounded region while the
  header stays pinned (`Table`'s new `containerClassName` prop)
- **Responsive** — lower-priority columns (Agent, Created, Sentiment) hide
  on narrow viewports; the table scrolls horizontally below that
- **Per-row actions** — **AI Summary** opens a `Modal` with a generated
  summary and sentiment read; **View details** opens a `Sheet` with the
  full ticket, a conversation preview, and metadata

Mock data (46 tickets) is generated with a seeded PRNG in
`features/tickets/data/mock-tickets.ts` — deterministic on both server and
client, unlike `Math.random()`, which would cause a hydration mismatch.

### Ticket detail page (`/tickets/[id]`)

Clicking "View details" on any row navigates to a full ticket workspace
(statically pre-rendered for all 46 mock tickets via
`generateStaticParams`). All state is centralized in one React context
(`features/tickets/detail/context.tsx`) so editing a field in one panel —
e.g. using the AI suggested reply — can update another (the reply
composer) without prop-drilling.

Every editable section is a **React Hook Form + Zod** form
(`features/tickets/detail/schemas.ts`):

- **Customer information** — inline edit/save form (name, email, phone, company)
- **Properties** — Status / Priority / Assigned agent, auto-saves on change
- **Tags** — add via a validated form (dedupes, char limit), remove via the `×` on each badge
- **Conversation history** — full message thread + a reply composer form
- **Internal notes** — team-only notes, visually distinct from the customer-facing thread
- **Attachments** — a real file picker wired into RHF (validates a file was chosen; size/name pulled from the actual `File` object)
- **Timeline** — a read-only audit log that automatically grows as you edit the ticket (reply, note, tag, property change, attachment)
- **AI Summary**, **AI Suggested Reply**, **AI Sentiment Analysis** — generated by `features/tickets/lib/ai-summary.ts`; "Use this reply" pushes the suggested text into the conversation form for editing before sending

### Analytics page (`/analytics`)

`features/analytics/` covers CSAT, NPS, Resolution Time, First Response
Time, and Average Messages as `KpiCard`s (the same shared component used
on the support dashboard), plus four Recharts visualizations:

- **Area chart** — CSAT trend over the last 14 days
- **Line chart** — first response time vs. resolution time (dual Y axes)
- **Bar chart** — sentiment distribution (positive/neutral/negative)
- **Heat map** — ticket volume by day-of-week × time-of-day, built on
  Recharts' `ScatterChart` with a custom cell `shape` (there's no native
  Recharts heatmap type, so a categorical scatter plot with colored
  rectangles is the standard technique). It scrolls horizontally on
  narrow viewports rather than squishing illegibly — the same tradeoff
  real calendar-style heatmaps (e.g. GitHub's contribution graph) make.

All charts sit in `ResponsiveContainer`s and reflow with the grid at the
`sm`/`lg` breakpoints.

### AI Insights page (`/ai-insights`)

Six ChatGPT-report-style cards (`features/ai-insights/`), each with a
confidence score badge and a markdown-rendered report body:

- Weekly Summary, Customer Pain Points, Top Requested Features, Agent
  Performance Suggestions, High-Risk Customers, Escalation Prediction
- **Markdown rendering** via `react-markdown` + `remark-gfm`, with a
  hand-styled component map (`components/shared/markdown-content.tsx`) so
  headings, lists, tables, and blockquotes match this app's dark tokens
  exactly — no Tailwind Typography plugin or `prose-invert` guessing
- **Confidence score** badge per card (green ≥85%, blue ≥65%, amber below
  that), plus a "Generated {time}" timestamp
- **Expandable sections** — cards taller than ~216px collapse behind a
  fade-to-card-background mask with a "Show full report" toggle,
  height-animated with Framer Motion

### AI Assistant panel

A floating **Ask AI** button (`features/ai-assistant/`) sits in the bottom
corner of every dashboard page (`app/(dashboard)/layout.tsx`) and opens a
ChatGPT-style slide-over:

- **Suggested prompts** — "Show unresolved tickets.", "Which customers are
  unhappy?", "Summarize today's support." — shown until the first message
- **Streaming responses** — `features/ai-assistant/lib/mock-stream.ts`
  reveals the mock answer word-by-word at a randomized cadence, with a
  brief "thinking" pause (typing dots) before the first token
- **Markdown + code block support** — reuses `MarkdownContent`, including
  fenced code blocks with a hover-to-reveal copy button
- **Mocked, data-backed answers, no backend** —
  `features/ai-assistant/data/mock-responses.ts` matches on keywords and
  builds its answer from the same `MOCK_TICKETS` data used elsewhere (e.g.
  "unresolved tickets" pulls real open/in-progress tickets, sorted by
  priority), so the numbers stay consistent with the rest of the app

## Authentication

Auth is powered by **Supabase** (`@supabase/ssr` + `@supabase/supabase-js`),
supporting Google, GitHub, and email/password sign-in. The app ships
without real credentials — everything below is what you configure on
your own Supabase project.

### Setup checklist

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL` — Project Settings → API
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — same page (the publishable/anon key)
3. In **Authentication → URL Configuration**, add your site URL and
   `.../auth/callback` as a redirect URL (e.g.
   `http://localhost:3000/auth/callback` for local dev).
4. In **Authentication → Providers**, enable **Google** and **GitHub** and
   fill in the OAuth client ID/secret for each (each provider's own
   console — Google Cloud Console / GitHub OAuth Apps — needs the
   Supabase callback URL shown on that provider's settings page).
5. Email/password sign-in is on by default. If you disable "Confirm
   email" in **Authentication → Providers → Email**, new users are signed
   in immediately after signup instead of needing to click a confirmation
   link.

### How it's wired up

- `lib/supabase/client.ts` / `server.ts` — browser and server client
  factories. Both return `null` if env vars are missing, so the rest of
  the app can degrade gracefully instead of crashing.
- `middleware.ts` + `lib/supabase/middleware.ts` — refreshes the session
  cookie on every request and enforces route protection. **Fails closed**:
  if Supabase isn't configured, or the session check itself errors,
  protected routes redirect to `/login` rather than risk exposing them.
- `app/(dashboard)/layout.tsx` — a second, server-side auth check
  (defense in depth, per Supabase's own guidance) that also fetches the
  user for the sidebar.
- `features/auth/context.tsx` — a client-side `AuthProvider` that tracks
  the live session (via `onAuthStateChange`) for instant UI updates
  (e.g. sign out) without a full page reload, and exposes a `loading`
  flag the Navbar uses to show a skeleton during the initial check.
- `app/auth/callback/route.ts` — exchanges the one-time code from an
  OAuth redirect or email confirmation link for a session, then sends the
  user to `?next=` (defaults to `/dashboard`).
- **Protected routes**: `/dashboard`, `/tickets`, `/customers`, `/agents`,
  `/analytics`, `/ai-insights`, `/knowledge-base`, `/settings`, `/billing`.
- **Redirect authenticated users to the dashboard**: signing in sends you
  to `/dashboard` (or wherever `?next=` points); visiting `/login` or
  `/signup` while already signed in redirects you straight to `/dashboard`.
- **Error handling**: invalid credentials, OAuth failures, and expired
  confirmation links all surface a readable message (`Alert` on the forms,
  a dedicated `/auth/auth-code-error` page for bad callback links) instead
  of a crash.

## Mock data

`lib/mock-data/` is the single source of truth for the app's realistic
mock dataset, generated deterministically (seeded PRNG — see
`lib/prng.ts` — so it's identical on server and client, and stable
across rebuilds):

- **100 customers** (`customers.ts`) — company name, contact, plan
  (Starter/Pro/Enterprise), seat count, health score, account age
- **20 agents** (`agents.ts`) — name, role, online/away/offline status
- **250 tickets** (`tickets.ts`) — linked to a random customer and agent
  (~12% unassigned), with random priority, status, one of 8 categories,
  a sentiment score skewed by priority/status, a stored mock AI summary
  paragraph, and a `createdAt` spread uniformly across the last 90 days

Tickets carry both the relational IDs (`customerId`, `agentId`) and
denormalized display strings (`customer`, `agent`) — the latter is what
the existing ticket table/detail UI already expected, so adding the
richer dataset didn't require touching every consumer. `features/tickets/data/mock-tickets.ts`
is now a thin adapter re-exporting from `lib/mock-data`, and the
Customers and Agents pages (`app/(dashboard)/customers`, `.../agents`)
read from it directly, including real per-customer ticket counts and
per-agent open-ticket counts computed from the same 250 tickets.

## Performance & accessibility

A dedicated optimization pass covered:

- **Server Components wherever appropriate** — `/ai-insights` was a
  Client Component only because its data carried Lucide icon
  *component references*, which can't cross the server→client boundary.
  Switched to storing an icon **name** (`InsightIconName`) and resolving
  it to a component inside the (already client) `InsightCard`, so the
  page itself went back to a Server Component with zero client JS of its
  own.
- **Lazy loading / code splitting** — every Recharts chart
  (`features/support-dashboard`, `features/analytics`,
  `features/subscriptions`) is now loaded via `next/dynamic({ ssr: false })`
  at the barrel-export level (`components/lazy.tsx` per feature), so
  consuming pages needed zero changes. Confirmed in the build output:
  `/analytics`'s own page bundle dropped to 470 B (charts now load on
  demand instead of shipping in the initial JS). The AI Assistant panel
  (`react-markdown` + `remark-gfm`) is lazy-loaded the same way — it's
  fixed on every dashboard page but its code doesn't download until the
  panel is actually opened.
- **Memoization** — `React.memo` on `ChatMessageBubble`: streaming
  updates only replace the in-progress message's object reference (see
  `assistant-panel.tsx`), so every earlier bubble in the conversation
  skips re-rendering on each streamed chunk. Also memoized `InsightCard`.
- **Suspense / Skeleton loaders** — every route now has a `loading.tsx`
  matching its real layout (Next wraps each in a Suspense boundary
  automatically), plus a shared `ChartSkeleton` used as the `loading`
  fallback for every lazily-loaded chart.
- **Image optimization** — `next.config.ts` is configured to serve
  AVIF/WebP. The app currently has no raster images (avatars are
  rendered as initials, matching Linear/Vercel-style dashboards), so
  there was nothing to convert to `next/image` — but the config is ready
  for when one is added.
- **Accessible components** — `aria-sort` on sortable table headers
  (verified in the rendered HTML), a skip-to-content link on every
  layout, `role="img"` + a descriptive `aria-label` on all 8 chart
  containers (SVG charts aren't otherwise announced to screen readers),
  a live region (`role="log" aria-live="polite"`) on the AI chat so
  streamed replies are announced, and `aria-controls`/`aria-expanded` on
  the AI Insights "Show full report" toggle. All icon-only buttons were
  audited and already carry `aria-label`s.
- **Other fixes caught along the way**: React Query Devtools was
  shipping in production regardless of environment — now code-split and
  only imported in development.

**On the Lighthouse ≥95 target**: this sandbox has no headless browser
to run an actual Lighthouse audit, so I can't report a real score. Every
change above is a standard, verifiable lever for Performance
(code-splitting, image config), Accessibility (the items above), and
Best Practices — run `npx lighthouse http://localhost:3000/dashboard
--view` yourself after `npm run build && npm run start` to confirm.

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
