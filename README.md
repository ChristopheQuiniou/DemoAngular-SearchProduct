# 🚲 BicycleSearch

A small, production-minded single-page application that searches a product catalogue in real time and presents the results as browsable bicycle listings with detail pages.

It was built as a focused exercise in **modern Angular (v21)** — standalone components, a signals-first architecture, and a fully reactive, race-safe search pipeline — with an emphasis on clean layering rather than feature count.

> **Tech:** Angular 21 · TypeScript 5.9 · RxJS 7.8 · Vitest · `@angular/build` (esbuild/Vite)

---

## Demo

🔗 **Live:** [searchproduct.quiniou-studio.com](https://searchproduct.quiniou-studio.com)

<!-- ![BicycleSearch](public/search.png) -->

```bash
npm install
npm start          # → http://localhost:4200
```

---

## What it does

- **Live search** — results update as you type, debounced and de-duplicated, with in-flight requests cancelled when the query changes.
- **Detail pages** — each result links to its own route (`/bicycle/:id`) with the id bound directly as a component input.
- **Loading & empty states** — a shared spinner and "no results" handling driven by signals.
- **Static pages** — home, about (with a contact form), and a wildcard 404.

The data currently comes from the public [DummyJSON](https://dummyjson.com/) products API, mapped into a domain `Bicycle` model. Because the mapping is isolated in the service layer, **swapping in a real bicycle-data API is a one-file change** (see _Architecture_).

---

## Architecture & engineering highlights

This is the part worth reading. The app is small, but the decisions are deliberate.

### Signals-first state, owned by the service
`BicycleService` is the single source of truth. It exposes signals (`searchTerm`, `results`, `isLoading`, `noSearchTerm`) that components read directly — no prop-drilling, no manual subscriptions in components, no shared-state bugs between the search bar and the results list.

### A reactive, race-safe search pipeline
The search is fully declarative. A writable `searchTerm` signal is bridged into RxJS, transformed, and bridged back into a read-only signal via Angular's `rxjs-interop`:

```mermaid
flowchart LR
  I["input"] -->|setSearchTerm| S["searchTerm · signal"]
  S --> O["toObservable"]
  O --> F["filter · non-empty"]
  F --> D["debounceTime · 800ms"]
  D --> U["distinctUntilChanged"]
  U --> L1["tap → isLoading = true"]
  L1 --> SW["switchMap → HTTP GET"]
  SW --> C["catchError → [] "]
  C --> L0["tap → isLoading = false"]
  L0 --> R["results · signal"]
  R --> V["result-list renders"]
```

Three details that matter:
- **`switchMap`** cancels the previous request when a new term arrives — a slow old response can never overwrite a newer one (no UI race conditions).
- **`catchError` inside the inner pipe** keeps the outer stream alive on an HTTP failure, so one error doesn't permanently kill search.
- **Loading state** is flipped with `tap` *before* and *after* `switchMap`, so the spinner stays on across cancelled-and-restarted requests.

### Clear API boundary (DTOs → domain model)
The raw API shape (`ProductDTO` / `ProductSearchDTO`) is kept **private to the service** and never leaks into the UI. A mapping function translates it into the app's own `Bicycle` model, so the rest of the codebase speaks a consistent, UI-friendly vocabulary and is insulated from upstream API changes.

### Modern routing
Standalone `provideRouter` with:
- **`withComponentInputBinding()`** — route params arrive as component inputs (`bicycle/:id` → an `id` input signal) instead of manual `ActivatedRoute` plumbing.
- **Lazy-loaded routes** (`loadComponent`) for every non-home page, keeping the initial bundle small.

### Tooling
Built on Angular's current stack: the `@angular/build` (esbuild/Vite) application builder and **Vitest** for tests — not the legacy Webpack/Karma setup.

---

## Project structure

```
src/app/
├── pages/                    # routed (lazy-loaded) components — thin, compose children
│   ├── homepage/
│   ├── search-page/
│   ├── bicycle-details-page/ # reads :id via input binding, looks up the result
│   ├── about-page/
│   └── not-found-page/
├── Components/               # feature components
│   ├── search-bar/           # writes to the service's searchTerm
│   ├── result-list/          # reads the service's results
│   ├── bicycle-card/
│   └── contact-form/
├── shared/                   # reusable, presentation-only
│   ├── spinner/
│   └── image-card/
├── services/
│   └── bicycle-service.ts    # state owner + reactive pipeline + DTO mapping
├── models/
│   └── bicycle.ts            # domain model
├── Pipes/
│   └── truncate-pipe.ts
├── app.routes.ts
└── app.config.ts             # router + HttpClient providers
```

---

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
# install dependencies
npm install

# run the dev server (hot reload) at http://localhost:4200
npm start

# production build → dist/
npm run build

# run unit tests (Vitest)
npm test
```

---

## Possible next steps

A short, honest backlog — what I'd reach for next:

- Add a contract/interface for the data source so the API can be swapped behind a token (DummyJSON → a real bike-spec API).
- Pagination / infinite scroll on results.
- Persist a "favourites" list with a signal + `localStorage` effect.
- Component/integration tests around the search pipeline (debounce, cancellation, error recovery).
- Accessibility pass (focus management on route change, ARIA on the search input).

---

## Notes

- **Data source:** DummyJSON is used as a stand-in catalogue while a dedicated bicycle-data API is evaluated. The mapping layer means the UI is already decoupled from it.
- Built with Angular CLI 21.2.

## Author

**Christophe Quiniou** — Quiniou Studio

## License

MIT — feel free to use this as a reference.
