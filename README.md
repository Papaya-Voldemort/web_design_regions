# Spanish Fork Connect: FBLA Website Design

A community events directory for Spanish Fork, Utah, available in English and Spanish, with accessibility settings. Built with SvelteKit, Paraglide (i18n), Vitest and Playwright.

## Run

```sh
bun install
bun run dev        # http://localhost:5173  (Spanish: /es)
bun run build && bun run preview
```

## Test

```sh
bunx vitest --run           # unit + component tests
bunx playwright test        # Chrome, Firefox, Safari (WebKit), mobile, tablet
bun run lint && bun run check
```

## Where things are

- `src/lib/data/events.ts`: event data and search logic
- `messages/en.json`, `messages/es.json`: all interface text
- `src/lib/components/`: EventCard, SettingsPanel
- `src/e2e/`: Playwright browser tests
- `docs/DESIGN.md`: wireframes, rationale and sources · `docs/mockups/`: screenshots

## Deploy

The site builds to a standalone Node server with `@sveltejs/adapter-node`:

```sh
bun run build
bun run start      # serves build/ on $PORT (default 3000)
```

`railpack.json` configures [Railpack](https://railpack.com) to build a container image: it installs with Bun, runs `bun run build`, and starts the server with `node build`. The explicit start command keeps Railpack from treating the app as a static Vite site, because the server is needed for language detection.
