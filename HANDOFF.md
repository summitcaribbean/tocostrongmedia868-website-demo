# Toco Strong Media 868 handoff

A private, unofficial website concept by Summit Marketing Group. The current refinement is on `redesign/final-cut`; merging it to `main` publishes it.

## Run

1. `bun install --frozen-lockfile`
2. `bun run dev` for development on port 3000. To see the opening again, clear the `toco-lens` session key or open a new tab.
3. `bun run lint`, `bun run typecheck`, `bun run build`, then `bun run test`. Tests run against the production build on port 3168. Set `CHROME_PATH` to use an installed Chrome.

## Change things

- Events, photographs and reels: `content/events.ts` and `content/media.ts`
- Services copy: `content/services.ts`
- Headlines: `content/boards.source.json`, then `node scripts/fit-type.mjs`
- New or replaced photographs: `bun scripts/prepare-media.mjs` rebuilds the badge, blade treatments and loading previews

The booking flow prepares and copies a draft. It sends nothing, stores nothing and makes no reservation. Indexing stays off.

[Redesign notes](docs/REDESIGN.md) · [Questions for the owner](docs/OPEN_QUESTIONS.md) · [Business research](docs/BUSINESS_RESEARCH.md) · [Media manifest](docs/INSTAGRAM_MEDIA_MANIFEST.md)
