# Toco Strong Media 868

An unofficial website concept by Summit Marketing Group for a Trinidad and Tobago photography and videography business. Next.js App Router, TypeScript, Tailwind CSS and Bun, with GSAP, Motion and three.js.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

```sh
bun run lint
bun run typecheck
bun run build
bunx playwright install chromium
bun run test
```

See [HANDOFF.md](HANDOFF.md) for how to change content and [docs/REDESIGN.md](docs/REDESIGN.md) for the design. Set `NEXT_PUBLIC_SITE_URL` for an approved preview domain. Metadata, headers and robots rules keep the site out of search.
