# AGENTS.md

Single-page Astro 6 static landing site for PT Legenda Inti Makmur (Indonesian supplier B2B), with a Sanity CMS admin panel at `/admin`. Deployed to `https://ads.legendaintimakmur.com` on Vercel (site URL set in `astro.config.mjs`).

## Stack & conventions

- **Astro 6 (static output) + Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.js`; global CSS at `src/styles/global.css` uses `@import "tailwindcss"`).
- **Bun** is the package manager (`bun.lock`); Node >= 22.12. `@iconify-json/mdi` is the only icon set; use `astro-icon` with the `mdi:` prefix (`<Icon name="mdi:phone" />`).
- **Sanity CMS** (`sanity` v7, `@sanity/astro` v4) with Sanity Studio embedded at `/admin` (static build + hash routing, no adapter needed).
- **All site content and code comments are in Bahasa Indonesia** — keep it that way. `AGENTS.md` itself stays in English.
- **Prettier** with `prettier-plugin-astro` (see `prettierrc.mjs`); no format script exists. Run `bunx prettier --config prettierrc.mjs --write "src/**/*.astro"`. Note: HTML comments `<!-- -->` are invalid inside `{...}` JSX expressions — use `{/* */}` or Prettier errors.

## Commands

- `bun install` — install dependencies.
- `bun run dev` — dev server on `localhost:4321` (admin: `localhost:4321/admin`).
- `bun run build` — production build to `dist/` (also generates `sitemap-index.xml` via `@astrojs/sitemap`).
- `bun run preview` — preview the build.
- `SANITY_WRITE_TOKEN=... bun scripts/seed-sanity.mjs` — one-off, idempotent content seed (uploads local images and creates the initial documents).

There are **no test, lint, or typecheck scripts**. Verify changes with `bun run build` (compiles all `.astro` frontmatter and the Studio). README.md is the untouched Astro starter template — ignore it.

## Sanity CMS

- **Project:** `5rqwe2bq`, dataset `production` (public read).
- **Admin panel:** `/admin` (Sanity Studio, title "Legenda Inti Makmur"). Login via Google/email invitation — no GitHub account required.
- **Env:** `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` (see `.env.example`). `SANITY_WRITE_TOKEN` is only needed locally for the seed script and must never be committed or put in Vercel.
- **Schemas** live in `sanity/schemaTypes/`:
  - `produk` — 4 category cards in `#produk` (title, subtitle, description, image + alt, publish, order).
  - `testimoni` — `#testimonial` (name, role, company, comment, initials, rating 1–5, publish, order).
  - `video` — `#dokumentasi` (title, wilayah, badge, aspect `16/9`/`9/16`, URL, optional poster, publish, order).
  - `logistik` — cards in `#rekam-jejak` (image **or** video URL + poster, publish, order).
  - `statistik` — singleton document `_id: "statistik"` with 1–3 stat cards.
  - `faq` — `#faq` (question, answer, publish, order).
- **Ordering:** drag-and-drop via `@sanity/orderable-document-list` (`orderRank` field). Queries sort by `orderRank asc`.
- **Drafting:** only documents with `isPublished == true` render on the site.
- **Studio config:** `sanity.config.ts`; menu structure in `sanity/structure.ts`.
- **CORS:** in Sanity Manage → API → CORS origins, allow `http://localhost:4321` and `https://ads.legendaintimakmur.com` with **Allow credentials** (required for Studio login).
- **Publish flow:** editing content does **not** change the live site instantly. A Sanity webhook must call a Vercel **Deploy Hook** to rebuild (~1–2 min). No write token is needed on Vercel; the build only reads the public dataset.

## Architecture

- `src/pages/index.astro` is the main landing page; it composes one section component per block in `src/components/`.
- `src/pages/produk/index.astro` is the product catalog hub; `src/pages/produk/[slug].astro` generates one static SEO page per published Sanity `produk` document. `src/pages/404.astro` is a noindex fallback.
- **Anchor contract:** Homepage section IDs are `#hero`, `#produk`, `#dokumentasi`, `#rekam-jejak`, `#faq`, `#kontak`. Navbar/Footer use root-relative anchors (e.g. `/#kontak`) so they work from product pages. Every section needs `scroll-mt-24` (fixed navbar is 80px). `index.astro` imports `Portfolio.astro` under the alias `RekamJejak`.
- **CMS data layer:** `src/lib/sanity.ts` holds TypeScript interfaces, GROQ queries and fetchers (`getProduk`, `getProdukBySlug`, `getProdukSlugs`, `getTestimoni`, `getVideo`, `getLogistik`, `getStatistik`, `getFaq`). Components/pages call these in frontmatter with top-level `await` at build time.
- **Images:** content-managed photos live in Sanity and are served through the Sanity CDN via `src/lib/image.ts` (`fotoUrl` / `fotoSrcSet`, auto WebP/AVIF + crop/hotspot). Static brand assets (logo, favicons, og-images, WhatsApp icon) stay in `public/`; hero/trust-bar photos that are not managed in the CMS stay in `src/assets/images/` (currently only `produksi.jpg`). The six images used once by the seed script live in `scripts/seed-assets/`, not in `src/assets/images/`.
- **SEO:** `Layout.astro` emits canonical/OG/Twitter metadata and global JSON-LD (`Organization`/`LocalBusiness`/`WebSite`) and accepts per-page schema. Homepage emits `ItemList`; catalog emits `CollectionPage`/`BreadcrumbList`; product detail emits `BreadcrumbList`/`Product`. `Faq.astro` emits `FAQPage` JSON-LD. `robots.txt` disallows `/admin`, and `astro.config.mjs` filters `/admin` and `/404/` out of the sitemap.
- **Video section:** `Dokumentasi_gudang.astro` (`#dokumentasi`) renders Sanity videos. `ui/VideoEmbed.astro` auto-detects the type from the URL: `.mp4` → `<video>`, YouTube → `youtube-nocookie` iframe, Facebook reel → `plugins/video.php` iframe (no SDK). For `.mp4`, upload a poster in the CMS so a photo shows instantly; external hosts like `files.catbox.moe` are flaky, so never rely on them for first paint.
- **Visibility:** sections render only CMS items, so an empty dataset yields empty section lists. Run the seed script (or add content in `/admin`) before building a new environment.

## Gotchas

- **Astro 6 config must be an object** — exporting a function from `astro.config.mjs` is silently ignored (all integrations disappear). Keep the `defineConfig({ ... })` object form.
- **WhatsApp number `6282221155363` is duplicated across files**: `index.astro`, `Navbar.astro`, `Kontak.astro` (WA link + form handler `nomorAdmin`), `CtaFix.astro`, `StickyCta.astro`, `Footer.astro`, `Testimonial.astro`. Change it in all places.
- **Meta Pixel tracking:** `Layout.astro` runs a global tracker for elements with `data-pixel-event` + `data-pixel-name`. Use only canonical event names — `Contact`, `Lead`, `ViewContent`, `ClickInternalNav` — matching `daftarEventStandar` in the tracker. Anything else fires as a custom event.
- Interactive scripts (mobile menu, WhatsApp form, counter, floating WA reveal) are inline `<script is:inline>` wired to both `DOMContentLoaded` and `astro:page-load` — follow that pattern for new interactivity. The counter animation lives only in `Layout.astro`.
- **`*.mp4` is gitignored**; local video files must not be committed — all videos are external URLs.
- **Secrets:** `.env`, `.env.production`, `dist/` and `.astro/` are gitignored. Never commit `SANITY_WRITE_TOKEN`; rotate it in Sanity Manage if it leaks.
- The old tracked `pnpm-lock.yaml` / `pnpm-workspace.yaml` were removed in favor of Bun; use Bun commands.
