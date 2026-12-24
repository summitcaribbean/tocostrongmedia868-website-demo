# Toco Strong Media 868 handoff

The site in this repository is a private, unofficial website concept by Summit Marketing Group.

## Current design

The redesigned site uses a silent aperture entrance, a layered editorial cover, a scroll-driven three-chapter exhibition, a searchable photography contact sheet and a screening room. Behind the Frame combines frame selection and photo inspection. Individual Albums and Videos, Archive, About, Services and Enquiries use the new visual system. Albums and Videos remain direct links on mobile.

The entry runs once per tab session. Clear the `toco-aperture-2026` session key or open a new browser context to replay it.

## Run and verify

1. Run `bun install --frozen-lockfile` and `bun run dev` for development on port 3000.
2. Run `bun run lint`, `bun run typecheck`, and `bun run build`. The browser suite runs against a production build on port 3168 with `bun run test`.
3. Set `CAPTURE_DEMO=1` before the test command to regenerate the visual review screenshots beside the repository.

## Before launch

The demo uses 13 cleared photographs and six reel covers from the existing Instagram inventory. The screening room links to the reel publications. It includes a separate silent photo montage. To host video, add authorised, music-free originals to `public/media/video/` and set the corresponding reel fields in `content/media.ts`. Confirm camera credits, logo, colour values and public media permission with the owner. The enquiry creates and copies a local draft. The Instagram link is a separate user action.

[Redesign notes](docs/REDESIGN.md) · [Business research](docs/BUSINESS_RESEARCH.md) · [Media manifest](docs/INSTAGRAM_MEDIA_MANIFEST.md) · [Private repository](https://github.com/Phasert/tocostrongmedia868-website-demo)
