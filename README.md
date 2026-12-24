# Toco Strong Media 868

An unofficial website concept by Summit Marketing Group. A silent aperture opens onto a layered editorial cover and a scroll-driven exhibition. The collection uses 13 approved Instagram photographs and six original reel covers, with credits and links to the published posts.

## Run locally

Requires Bun and Node.js 20.9 or later.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). Separate Albums and Videos tabs contain the photo contact sheet and screening room. Behind the Frame lets you select, zoom and reframe a photograph. The booking flow prepares and copies an enquiry draft. It sends nothing and stores no personal data.

## Verify

```sh
bun run typecheck
bun run lint
bun run build
bunx playwright install chromium
bun run test
```

The Playwright suite runs against a production build on port 3168. Set `CAPTURE_DEMO=1` to export nine visual-review screenshots to `Toco Strong redesign/` beside the project.

## Media and launch

- [Business research](docs/BUSINESS_RESEARCH.md)
- [Instagram sources, attribution and remaining media](docs/INSTAGRAM_MEDIA_MANIFEST.md)
- [Redesign notes and event sources](docs/REDESIGN.md)

`content/media.ts` is the source of truth for the archive. Add cleared, music-free video files to `public/media/video/`, add their posters and captions, and register them on the corresponding reel. The screening room has a separate silent photo montage. Keep the linked Instagram source beside each item.

The concept supports a private preview. The metadata and crawl headers disable indexing. Set `NEXT_PUBLIC_SITE_URL` for a future approved preview domain and rebuild. An official launch needs the studio’s sign-off on logo, credits, public media rights, video and contact destination.
