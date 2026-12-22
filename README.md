# clerkify.io

Marketing site for Clerkify, the legal practice of n8n Lab. Static Astro site (Tailwind CSS v4, self-hosted fonts, no client framework), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm ci
npm run dev       # local dev server
npm run build     # static build into dist/
npm run check     # astro check (types)
npm run check:seo # validate the static build in dist/ (run after npm run build)
npm run shots     # build, serve dist on :4319, screenshots into .shots/ (see scripts/shots.mjs)
npm run og        # regenerate public/og.png and the icons (see scripts/og.mjs)
```

Requires Node 22. The screenshot and OG scripts use Playwright's Chromium (or an installed Edge/Chrome).

### Success Stories media

The MP4s stream from the versioned [Success Stories media release](https://github.com/trbojevicstefan/clerkify/releases/tag/success-stories-media-v1).
The build fetches the posters, English captions, and chapter markers when they
are missing. To refresh them explicitly, run `npm run prepare:success-stories -- --release`.

For a preview with the local masters, run
`npm run prepare:success-stories -- "/absolute/path/to/Final"` and then
`npm run dev`. The importer uses `Final/Materijali/` and includes Spencer Law’s
shorter cut. Imported files are ignored by Git. Use a clean checkout for release builds.
