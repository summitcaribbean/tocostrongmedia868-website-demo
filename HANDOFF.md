# Toco Strong Media 868 handoff

The Next.js demonstration is implemented in this folder. The original checkpoint contained the project scaffold and Instagram files. The resumed work uses those files in the application and expands the research and creative direction.

## What is ready

- The home page has a camera-focus opening over an authentic Carnival photo, a Pavement Lime reel feature, an editorial album selection, the scroll-driven Caribbean story, a scrubbable edit timeline, a keyboard- and touch-friendly viewfinder, and a collaboration enquiry section.
- Albums and Videos have separate tabs on desktop and mobile. There are four photo albums, six reel pages, an archive with format, category and event year filters, and Services, About and Book a Shoot pages.
- The photo viewer supports modal full-frame viewing, keyboard navigation, touch swiping and focus restoration. Each original Instagram publication is credited. The demo enquiry flow reviews, edits and copies a draft locally.
- [Business research](docs/BUSINESS_RESEARCH.md) covers the reviewed evidence and uncertainty. The [Instagram media manifest](docs/INSTAGRAM_MEDIA_MANIFEST.md) identifies all 13 photos, six covers, and the remaining media.
- [Local instructions](README.md) cover running, testing and extending the app.

Production build, TypeScript, ESLint and all seven Chromium Playwright tests passed. The browser suite covers routes, both portfolio tabs, archive filters, keyboard and swipe gallery navigation, the viewfinder, timeline, enquiry flow, reduced motion, mobile overflow, and axe on the four core pages. Desktop, mobile and timeline screenshots were saved beside the project and reviewed. A loopback-only preview responded on port 3000.

## Continue here

1. Run `bun install --frozen-lockfile` and `bun run dev`. The normal local preview is `http://localhost:3000`.
2. The production suite runs with `bun run build` followed by `bun run test`. Run `bun run typecheck` and `bun run lint` after changing code.
3. To add hosted video, place authorised masters or optimised encodes in `public/media/video/`, then update `content/media.ts`. Register each poster and caption track if available. The current site uses reel covers and direct Instagram links. Hosted playback and hero mute controls remain unverified until source footage is available.
4. Ask the business to confirm the official logo and colour values, production and photographer credits, and permission for a public release. The favicon and wordmark are concept treatments. Keep the Instagram contact destination unless the owner confirms a separate booking channel.
5. The expanded brief authorises pushing to the existing private repository, [Phasert/tocostrongmedia868-website-demo](https://github.com/Phasert/tocostrongmedia868-website-demo). Deployment still requires approval.
