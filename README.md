# Toco Strong Media 868

An unofficial local-first website concept by Summit Marketing Group. The pitch uses 13 Instagram photographs and six original reel covers, with credits and links to the published posts.

## Run locally

Requires Bun and Node.js 20.9 or later.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). Separate Albums and Videos tabs contain the photo collections and Instagram reel links. The booking flow prepares and copies an enquiry draft. It sends nothing and stores no personal data.

## Verify

```sh
bun run typecheck
bun run lint
bun run build
bunx playwright install chromium
bun run test
```

The Playwright suite runs against a production build on port 3168. Set `CAPTURE_DEMO=1` to save desktop and mobile hero screenshots in the directory above the project.

## Media and launch

- [Business research](docs/BUSINESS_RESEARCH.md)
- [Instagram sources, attribution and remaining media](docs/INSTAGRAM_MEDIA_MANIFEST.md)

`content/media.ts` is the source of truth for the archive. Add cleared video files to `public/media/video/`, add their posters and captions, and register them on the corresponding reel or in `films.hero` and `films.showreel`. The shared player uses native video controls for portfolio and showreel files and only attempts muted, in-view autoplay for the hero. Keep the linked Instagram source beside each item.

The concept supports a private preview. The metadata and crawl headers disable indexing. Set `NEXT_PUBLIC_SITE_URL` for a future approved preview domain and rebuild. An official launch needs the studio’s sign-off on logo, credits, public media rights, video and contact destination.
