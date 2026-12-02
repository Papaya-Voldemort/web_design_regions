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

Deploy: `adapter-auto` detects Vercel, Netlify or Cloudflare automatically.
