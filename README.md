# 🎥 Live Demo Video: https://drive.google.com/file/d/1tcDwjvr6Sljer7FyGyO9G19mRuDadli9/view?usp=sharing

# 

# Collector's Hub

A responsive web app for collectors to browse a marketplace, discover community posts, and manage a personal collection. Built for the React Web Developer Internship Assignment.

**Modules:** Marketplace · Community Feed · My Collection

\---

## Setup Instructions

Requires Node.js 18+.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

Other commands:

```bash
npm run build     # type-check + production build to /dist
npm run preview   # serve the production build locally
npm run lint       # type-check only
```

No environment variables, backend, or authentication are required — all data is mocked client-side (see "Assumptions" below).

\---

## Assumptions Made

* **No backend / no auth**, per the assignment brief. All data (24 marketplace listings, 18 community posts) lives in `src/data/mockData.ts` and is served through a small mock API layer (`src/api/mockApi.ts`) that adds artificial network latency (\~600ms) so loading states are meaningful and observable.
* **"My Collection" is local to the browser.** Owned / Wishlist / Selling items, likes, saved posts, and the theme preference are persisted to `localStorage`, so they survive a page refresh but are specific to one browser.
* **Images** are placeholder photos from `picsum.photos`. A handful of products and posts are intentionally seeded with `image: null` to exercise the "missing image" empty-state graceful-degradation requirement.
* **Estimated Value** in My Collection is taken from the item's marketplace price at the time it was added (mocked, as the brief allows).
* **"Simulate error" checkbox** on the Marketplace and Community Feed toolbars is a deliberate, visible testing hook — since there's no real flaky backend to demonstrate the error state naturally, this lets a reviewer trigger it on demand instead of me hard-coding a random failure rate that would make the demo unreliable.
* Duplicate prevention is scoped **per bucket** — the same item can exist in both Wishlist and Owned (that's a legitimate real-world case: something you own but are also tracking a duplicate/upgrade for), but adding the same item twice to the *same* bucket is blocked with a toast notification instead of a silent no-op.

\---

## Libraries Used

|Library|Purpose|
|-|-|
|React 19 + TypeScript|Core framework|
|React Router 7|Routing (`/`, `/product/:id`, `/feed`, `/post/:id`, `/collection`)|
|Tailwind CSS v4|Styling, via the `@tailwindcss/vite` plugin|
|Vite|Build tool / dev server|

No UI kit (Material UI / Chakra / Ant) was used — all components (cards, toolbar, toasts, skeletons, empty/error states) are hand-built to match a custom visual identity rather than a library's default look.

State management is React Context + `useState`/`useReducer`-style hooks (`src/context/AppContext.tsx`) — no Redux/Zustand, since the app's shared state (collection items, likes, saves, theme, toasts) is small and doesn't need more than Context provides.

\---

## Additional Features Implemented

Beyond the core functional requirements:

* **Filters persist in the URL** (`?q=\&category=\&condition=\&sort=\&view=`) via a `useUrlState` hook wrapping `useSearchParams`, so selections survive navigation and the browser back/forward buttons — a specific "logical requirement" called out in the brief.
* **Dark mode** (bonus feature), defaulting to a dark "museum vitrine" theme, toggle in the navbar, persisted to `localStorage`.
* **Skeleton loaders** (bonus feature) for product cards, post cards, and collection rows.
* **Local persistence** (bonus feature) — collection, likes, saves, and theme all survive a refresh.
* **Grid / List view toggle** on the Marketplace.
* **Lazy-loaded images** (`loading="lazy"`) with a graceful fallback illustration for missing or broken images.
* **Debounced-feeling search** — filtering happens client-side against already-loaded data, so it's instant without needing an explicit debounce; a real backend-search implementation would add one at the fetch boundary.
* **Toast notification system** for feedback on every state-changing action (added / already exists / removed / moved).
* **Accessible interactive controls** — `aria-pressed` on toggle buttons (like, save, wishlist, view toggle), `aria-label`s on icon-only buttons, visible focus rings, and `prefers-reduced-motion` support.
* **Distinct visual identity** — a custom "specimen tag" motif on marketplace cards (a museum-label notch showing category) instead of a generic template look; details in the Design Notes below.

## Design Notes

The visual direction leans into the subject matter — a museum display case ("vitrine") for collectibles — rather than a generic SaaS look:

* **Palette:** deep vitrine green surfaces, warm ledger-cream paper tones, brass-gold as the primary accent (evoking museum labels / price tags), rust-red reserved for likes and error states.
* **Type:** Fraunces (display serif) for headings, Inter for body/UI text, IBM Plex Mono for prices and data — the mono face is deliberately used for anything numeric (prices, timestamps, result counts) to read like catalog/ledger data.
* **Signature element:** the small notched "specimen tag" on each marketplace card, styled like a museum object label.

## Project Structure

```
src/
  api/           mock API layer with simulated latency/errors
  components/    reusable UI: cards, toolbar, toasts, empty/error/skeleton states
  context/       AppContext — collection, likes, saves, theme, toasts
  data/          mock product/post data
  hooks/         useUrlState (URL-synced filters)
  pages/         Marketplace, ProductDetail, CommunityFeed, PostDetail, MyCollection, NotFound
  types/         shared TypeScript types
```

