# Kaaldarshi — public site

Public site for **Kaaldarshi**, an information company with three arms:
**Solutions** (data systems and business software, built for one company at a
time), **Udant** (its own intelligence platform) and **K Research**.

| Route | What it is | Where the words live |
| --- | --- | --- |
| `/` | The company and its three arms | `src/pages/index.astro` |
| `/solutions` | Solutions hub | `src/pages/solutions/index.astro` |
| `/solutions/<pillar>` | Six areas of work | `src/content/pillars/*.md` |
| `/solutions/<pillar>/<service>` | Twenty services | `src/content/services/*.md` |
| `/industries/logistics` | Logistics | `src/content/industries/*.md` |
| `/insights`, `/insights/<slug>` | Articles, on a paper ground | `src/content/insights/*.md` |
| `/udant` | The platform, and its access form | `src/pages/udant.astro` |
| `/k-research` | Published papers, on a paper ground | `src/lib/papers.ts` |
| `/about`, `/contact`, `/privacy` | | `src/pages/` |
| `/thanks`, `/404` | Not indexed | `src/pages/` |

## Adding or changing a page

Most pages are a Markdown file. Copy a neighbour in the same folder, change the
fields at the top and write the body. The build checks every field
(`src/content.config.ts`). A new service or insight then appears in the menus, hub
pages, sitemap and structured data by itself. Two kinds need a little more:

- **A new area of work (pillar):** draw its icon in `PillarGlyph.astro` and add a
  matching choice to `src/lib/contact.ts`.
- **A second industry:** add it to the menu in `SiteHeader.astro` and the footer in
  `SiteFooter.astro`, and replace the `/industries` redirect in `netlify.toml`.

New solutions pages also go in `tests/fixtures/solutions.mjs`, which pins their
headings and titles.

`related` and `industries` on a service name other files by their filename.
`primaryQuery` is the search phrase the page is written for; the copy gate
checks that it appears in the body.

Client work goes in `src/content/case-studies/`. The folder does not exist yet,
so nothing about case studies shows until there is a real one to publish (the
build prints one harmless warning about it).

## Copy rules

`npm run test:release` enforces most of these.

- Nothing invented: no client names, figures, testimonials or track record
  until they are real. A figure about the world carries its source.
- Practice is described, never promised. No service levels, no guarantees.
- No third-party product or cloud provider named on Solutions or industry pages.
- No single client type headlined. Logistics is an example.
- The founder is named once, on `/about`. Papers carry no byline, by choice.
- The home page domain list stays flat: four items, identical treatment. If one
  is ever featured, it reads as "intelligence plus some other stuff".

## Design

Direction in one line: **instrument, not dashboard** — ink ground, hairline
structure, a single signal colour reserved for state, and no decorative
"intelligence platform" imagery. Full comps and the design system live on the
project's Design canvas.

- **Ground is fixed by brand, not by `prefers-color-scheme`.** Ink everywhere,
  except K Research and Insights, which invert to paper because they are for reading. Pages opt
  in with `ground="paper"`, which re-points the same token names.
- **Signal `#CC4A2B` means state** — live, open, crossed, falsified, active.
  Never decoration, never a second brand colour. At 4.3:1 it is for marks and
  rules only; small signal text steps up to `#E57350` (6.5:1).
- **Steel `#7E9AAE` is data geometry only** and carries no brand meaning.

### The mark

`src/components/Mark.astro` holds the Kaaldarshi mark as a single even-odd
path, traced from the supplied raster with marching squares plus
Douglas-Peucker simplification — 14 subpaths, 341 points, 3.4KB, crisp from
20px to full bleed. It takes `currentColor`, so it recolours with the ground.
`public/favicon.svg` and `tools/og.svg` are generated from the same path.
`node tools/make-images.mjs` renders them to `public/og.png` (link previews do
not accept SVG) and `public/logo.png`.

**The artwork is never animated internally.** Its ring, spokes and triangle
share hole boundaries and cannot be separated without distorting it. Motion
belongs to `MarkBezel.astro`, which turns a ring of measuring ticks around the
static mark, driven by scroll position rather than a timer — so the movement
reports where you are on the page instead of just being busy.

The mark is rendered once in `Base.astro` as a **fixed** element (`.page-mark`),
not inside the hero. It stays with the viewport for the whole scroll, so the
bezel keeps turning and the lower half of a long page is never left bare.

### Material and motion

- **Film grain and a vignette** sit over the ground (`public/noise.png`, 13KB,
  tiled). On a dark site this is the difference between a flat page and a
  surface with a material.
- **Scale contrast carries the hierarchy**: display type runs to 124px against
  10px mono labels, roughly a 12x ratio.
- **Section headings alternate** between a vertical rail, a label beside the
  heading and a plain statement, so long pages do not read as one repeated slide.
- **Motion is transform and opacity only**, nothing travels more than 18px,
  and `prefers-reduced-motion: reduce` zeroes every duration and delay and
  stops the ticker.
- Scroll position publishes to a `--scroll` custom property **through the
  CSSOM**, which CSP does not gate — unlike a `style` attribute, which
  `style-src 'self'` would block.
- The ticker carries only true statements. No invented telemetry, no counters.

### There is no scroll-snap

It was built, measured and removed. Every section here is taller than the
viewport, and `scroll-snap-align: start` on a section taller than the scrollport
pins the page at the section start — a measured `scrollBy(0, 1500)` moved
**0px**. The rule was that the wheel always wins, so snap lost. Scroll
pagination is carried by the fixed rail (`ScrollRail.astro`) plus smooth anchor
scrolling. Do not reintroduce snap without re-measuring.

## Stack

- **Astro**, static output, with three small scripts: page motion, menus and the
  contact form. Every page works without them.
- **Netlify** hosting; build config and headers in `netlify.toml`
- No analytics, no embedded widgets, no trackers, no third-party requests

### Fonts

Self-hosted `woff2` in `public/fonts/`, sourced from the `@fontsource` packages
in `dependencies`. No font CDN, so there is no third-party request and no CSP
origin to allowlist.

Sanskrit terms are transliterated in **IAST**, not Devanagari — this is an
international site, and Devanagari narrowed the audience it read for. IAST
diacritics (Kāladarśī, pratyakṣa, anumāna) live in Latin Extended-A and Latin
Extended Additional, which the base latin cuts do not cover. The full
latin-ext cuts would add ~192 KB, so each face ships subset to just those
glyphs, 23 KB in total:

```bash
bash tools/subset-iast.sh
```

**If you add IAST characters not already in `tools/iast-glyphs.txt`, add them
there and re-run that script** — otherwise they fall back to a system font.
Requires `pip install fonttools brotli`.

## Local development

```bash
npm install
```

```bash
npm run dev
```

## Checks before a release

```bash
npm test
```

```bash
npm run test:dist
```

```bash
npm run test:release
```

- `test` covers the small functions in `src/lib`.
- `test:dist` builds the site for the live domain, then checks every page: the
  content security policy, titles, descriptions, links, canonical URLs, sitemap,
  structured data, menus and forms.
- `test:release` checks the copy on that same build. Run it after `test:dist`.

To see the build with the real content security policy applied, which `astro dev`
does not do (redirects and the other headers only work on Netlify):

```bash
node tools/preview-dist.mjs
```

## Security baseline

Enforced in `netlify.toml`:

- `Content-Security-Policy` with `default-src 'none'`, **no** `unsafe-inline`
  on `script-src` or `style-src`, and **no `data:` anywhere** — every
  directive resolves to `'self'`. Keep it that way: if something needs a
  `data:` URI, ship it as a file instead.
- `frame-ancestors 'none'` plus legacy `X-Frame-Options: DENY`
- HSTS with `includeSubDomains; preload`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` denying every powerful feature
- `Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy: same-origin`
- `X-Content-Type-Options: nosniff`

The build is written to satisfy that CSP rather than the other way round:

- `build.inlineStylesheets: 'never'` and `vite.build.assetsInlineLimit: 0`, so
  no `<style>` block and no `data:` URI is ever emitted.
- **No `style=""` attributes anywhere.** `style-src 'self'` blocks inline style
  attributes too, so design-time geometry (reading-strip fills, baseline ticks)
  resolves to utility classes in `global.css`. Add a step there before using it.
- `public/js/boot.js` is external and parser-blocking. Its only job is to add a
  `js` class before first paint, so progressive-enhancement states can hide
  themselves without an inline-script hash and without ever hiding content from
  a no-JS visitor.

`npm run test:dist` fails if any page breaks this.

Other rules:

- No secrets in the repository. `.env*` is gitignored except `.env.example`.
- The Udant access form and the contact form use **Netlify Forms** with a
  honeypot field and post to `/thanks` on the same origin, so `form-action
  'self'` holds. **Form detection must be switched on in Netlify (Forms), and the
  site redeployed after that, or submissions are lost.** To check, view the
  source of the live `/contact`: a working form has a hidden `form-name` input.
- No domain is hardcoded. `astro.config.mjs` reads `SITE_URL`, then Netlify's
  build-time `URL`, falling back to localhost — so canonical URLs, `og:url`,
  `robots.txt` and `sitemap.xml` are correct without anyone guessing a domain.
- Dependencies stay minimal and pinned; run `npm run audit` before each deploy.

## Accessibility

- Real `<button>`, `<a href>`, `<input>` + `<label>` throughout; no click
  handlers on divs.
- The capability tablist follows the ARIA tabs pattern with roving tabindex and
  arrow/Home/End keys. **Without JavaScript every panel renders, stacked** —
  nothing is hidden from a no-JS visitor.
- Visible focus ring on everything, never removed. Main buttons and form fields
  are at least 48px tall, and nothing is under the 24px minimum.
- `prefers-reduced-motion: reduce` drops every transition to 0ms and turns off
  smooth scrolling.
- Hit and miss marks differ in lightness as well as hue, so they survive a
  greyscale print and most colour-vision differences.

## Addresses

Both live in `src/lib/site.ts` so a change lands everywhere at once:

- `intelligence@kaaldarshi.systems` — Udant access requests
- `ariet@kaaldarshi.systems` — general contact

## Corporate detail

Company status, CIN and registered-office lines were deliberately pulled from
the site. The only corporate line that remains is the home-page footer:
`© Kaaldarshi Pvt Ltd · Est. 2026`. Do not scatter it back through the pages.
