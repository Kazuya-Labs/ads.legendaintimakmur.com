# AGENTS.md

Single-page Astro 6 static landing site for PT Legenda Inti Makmur (Indonesian supplier B2B). Deployed to `https://ads.legendaintimakmur.com` (set in `astro.config.mjs`).

## Stack & conventions

- **Astro 6 + Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.js`; global CSS at `src/styles/global.css` uses `@import "tailwindcss"`).
- **pnpm** (Node >= 22.12). `@iconify-json/mdi` is the only icon set; use `astro-icon` with the `mdi:` prefix (`<Icon name="mdi:phone" />`).
- **All content and code comments are in Bahasa Indonesia** — keep it that way.
- **Prettier** with `prettier-plugin-astro` (see `prettierrc.mjs`); no format script exists. Run `npx prettier --config prettierrc.mjs --write "src/**/*.astro"`. Note: HTML comments `<!-- -->` are invalid inside `{...}` JSX expressions — use `{/* */}` or Prettier errors.

## Commands

- `pnpm dev` — dev server on `localhost:4321`
- `pnpm build` — production build to `dist/` (also generates `sitemap-index.xml` via `@astrojs/sitemap`)
- `pnpm preview` — preview the build

There are **no test, lint, or typecheck scripts**. Verify changes with `pnpm build` (compiles all `.astro` frontmatter). README.md is the untouched Astro starter template — ignore it.

## Architecture

- `src/pages/index.astro` is the only page; it composes one section component per block in `src/components/`.
- **Anchor contract:** Navbar menu links (`#hero`, `#produk`, `#dokumentasi`, `#rekam-jejak`, `#faq`, `#kontak`) must match `<section id="...">` in components. Adding/renaming a section means updating both `Navbar.astro` `menus` and the component ID. Every section needs `scroll-mt-24` (fixed navbar is 80px). Note `index.astro` imports `Portfolio.astro` under the alias `RekamJejak`.
- **Main photos live in `src/assets/images/`** and are imported for Astro `<Image>` optimization (auto WebP + width/height). Only small assets (favicons, `whatsapp.svg`, og-images, manifest) stay in `public/` referenced by absolute path.
- **SEO:** LocalBusiness + FAQ JSON-LD live in `Layout.astro` (LocalBusiness) and `Faq.astro` (FAQPage). `robots.txt` + `sitemap-index.xml` are generated.
- **Video section:** `Dokumentasi_gudang.astro` (`#dokumentasi`) is data-driven — add a video by pushing one object `{ title, wilayah, badge, aspect, url }` to the `videos` array. `ui/VideoEmbed.astro` auto-detects type from URL: `.mp4` → `<video>`, YouTube → `youtube-nocookie` iframe, Facebook reel → `plugins/video.php` iframe (no SDK needed). For `.mp4` entries, add a `poster` field (imported `ImageMetadata` or URL string) so a photo shows instantly and the external video is only fetched on play — external hosts like `files.catbox.moe` are flaky, so never rely on them for the first paint. Same `poster` optional prop applies to the `logistik` array in `Portfolio.astro`.

## Gotchas

- **WhatsApp number `6282221155363` is duplicated across files**: `index.astro`, `Navbar.astro`, `Kontak.astro` (WA link + form handler `nomorAdmin`), `CtaFix.astro`, `StickyCta.astro`, `Footer.astro`, `Testimonial.astro`. Change it in all places.
- **Meta Pixel tracking:** `Layout.astro` runs a global tracker for elements with `data-pixel-event` + `data-pixel-name`. Use only canonical event names — `Contact`, `Lead`, `ViewContent`, `ClickInternalNav` — matching `daftarEventStandar` in the tracker. Anything else fires as a custom event.
- Interactive scripts (mobile menu, WhatsApp form, counter, floating WA reveal) are inline `<script is:inline>` wired to both `DOMContentLoaded` and `astro:page-load` — follow that pattern for new interactivity. The counter animation lives only in `Layout.astro`.
- **`*.mp4` is gitignored**; local video files must not be committed — all videos are external URLs.
- pnpm 11 requires build approvals in `pnpm-workspace.yaml` (`allowBuilds: esbuild/sharp`); `dist/` and `.astro/` (generated types) are gitignored.
