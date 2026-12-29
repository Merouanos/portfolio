# Merouane Belmokhtar — Portfolio

Production portfolio for **Merouane Belmokhtar**, Full-Stack Product Engineer — live at [merouanos.com](https://merouanos.com).

An editorial-meets-engineering-journal portfolio built with React, TypeScript, Vite, React Router and Motion. It combines a complete professional overview on the homepage with dedicated case-study pages for Wenari, Occibo Studio, ClimateCraft and Yak.

---

## Quick start

Requirements: **Node.js 24+** and npm. The project was built and verified with Node 24.21, Vite 8, React 19 and TypeScript 6.

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build (http://localhost:4173)
```

Quality gates:

```bash
npm run typecheck  # tsc --noEmit (strict)
npm run lint       # eslint . (TypeScript, hooks, jsx-a11y)
npm run test       # Vitest + Testing Library (22 tests)
npm run build      # production build
npm run verify     # typecheck + lint + unit tests + build

npm run build && npm run test:e2e   # Playwright browser tests (17 tests)
npm run screenshots                # QA screenshots → test-results/screens (needs preview server)
npm run og                         # regenerate public/og-image.png with Playwright + Edge
```

> Playwright and the capture/OG scripts use the locally installed Microsoft Edge (`channel: 'msedge'`), so no browser download is needed.

---

## Tech stack & architecture decisions

| Layer | Choice | Why |
| --- | --- | --- |
| Build | **Vite 8** + `@vitejs/plugin-react` | Fast, static-host-friendly output; matches the repo's lightweight static-site origin. |
| UI | **React 19** + **TypeScript 6 (strict)** | Strict compiler settings including `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, unused-symbol checks. No `any` in app code. |
| Routing | **React Router 7** (`createBrowserRouter`) | Real URLs, back/forward, hash-section navigation, 404 route. Case-study routes are code-split. |
| Styling | **Hand-written CSS** — design tokens + CSS Modules per component/feature | The editorial design needs precise typographic and grid control without utility-class noise. Tokens in `src/styles/tokens.css`; zero CSS-in-JS runtime. |
| Motion | **motion/react** (`LazyMotion` + `m`) + CSS | Animation features load in a separate async chunk (24 KB gzip); above-the-fold hero choreography is pure CSS so LCP never waits on JS. |
| Content | Typed data modules under `src/content/` | Sections are rendered from typed records; adding an experience, document or project entry is a data edit. |
| State | Local component state + hooks only | No global state library; no contact form (direct email + clipboard instead of a fake form). |
| Testing | Vitest + Testing Library + Playwright + axe-core | Unit/component behaviour, browser flows at desktop and mobile, automated WCAG 2.2 AA scans. |
| Hosting | Static Vercel deployment (`vercel.json`) | SPA rewrites for case-study URLs, long-lived caching for hashed assets/fonts. Auto-detected Vite build. |

### Code splitting & performance strategy

- **Homepage stays in the initial bundle**; the four case-study pages are `React.lazy` chunks, prefetched on hover / focus / touch intent (see `useRoutePrefetch` in `AppLayout`).
- **Motion features are async**: `AppProviders` passes a dynamic import to `LazyMotion`. The hero and header paint and animate from CSS immediately; scroll reveals (`whileInView`) and dialogs activate once the feature chunk arrives.
- **No loading spinner fallback** for lazy routes: `<main>` reserves viewport height so the footer never jumps into view (CLS = 0) while a chunk loads.
- The initial page has **no opacity entrance animation**; route changes fade in via CSS.
- **Fonts** are self-hosted latin subsets (Playfair Display variable + italic, Poppins 400/500/600, Spline Sans Mono variable) with `font-display: swap`. Four above-the-fold faces are preloaded; there are no third-party font requests.
- **Images** are WebP with responsive `srcset`/`sizes`, explicit width/height, lazy loading below the fold and `fetchPriority="high"` for LCP visuals. The hero artifact is statically preloaded in `index.html`.
- **PDF previews** are pre-rendered WebP images of the real documents; no PDF.js or PDF viewer library is shipped.

### Measured Lighthouse results

Run locally on 29 December 2026 against `vite preview` with Lighthouse 13.9.1 and headless Microsoft Edge. These are local lab numbers, not field data; production results will vary with hosting and network.

| Page | Form factor | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage | Mobile | **97** | 100 | 100 | 100 | 1.7 s | 140 ms | 0 |
| Homepage | Desktop | **100** | 100 | 100 | 100 | 0.4 s | 20 ms | 0 |
| Wenari case study | Mobile | **94** | 100 | 100 | 100 | 2.9 s | 140 ms | 0 |
| Wenari case study | Desktop | **100** | 100 | 100 | 100 | 0.4 s | 20 ms | 0 |
| Yak notes | Mobile | **88** | 100 | 100 | 100 | 3.5 s | 170 ms | 0 |
| Yak notes | Desktop | **100** | 100 | 100 | 100 | — | — | — |
| Occibo case study | Mobile | **83** | 100 | 100 | 100 | 3.9 s | 270 ms | 0 |
| ClimateCraft case study | Mobile | **79** | 100 | 100 | 100 | 4.4 s | 290 ms | 0 |

Case-study mobile scores are lower on cold deep links because the page chunk and hero image are fetched after the entry bundle. Navigating from the homepage prefetches on intent and feels immediate. Moving case studies into the initial bundle was tested and dropped the homepage from 97 to 88, so the lazy-route trade-off was kept.

---

## Project structure

```
.
├─ index.html                  # Static metadata, JSON-LD, font/image preloads, noscript
├─ public/
│  ├─ documents/               # Original PDFs (byte-identical copies)
│  ├─ images/                  # Optimised WebP project art + documents/ page previews
│  ├─ fonts/                   # Self-hosted woff2 subsets
│  ├─ favicon* / icon-*.png    # Generated editorial "M" mark + icons
│  ├─ og-image.png             # 1200×630 social card
│  ├─ robots.txt, sitemap.xml, site.webmanifest
├─ scripts/
│  ├─ generate-og.mjs + og-template.html   # Renders public/og-image.png
│  └─ capture.mjs              # Breakpoint + flow screenshots + overflow audit
├─ src/
│  ├─ main.tsx                 # Entry; global styles
│  ├─ app/
│  │  ├─ App.tsx               # Providers + RouterProvider
│  │  ├─ router.tsx            # Route table (homepage + 4 case studies + 404)
│  │  ├─ lazyPages.ts          # Lazy route modules + prefetch map
│  │  ├─ motionFeatures.ts     # Async Motion features (domAnimation)
│  │  └─ providers/AppProviders.tsx
│  ├─ components/
│  │  ├─ layout/               # AppLayout, Header, MobileMenu, Footer, ScrollManager,
│  │  │                        # CaseStudyLayout, CaseSection
│  │  └─ ui/                   # Button, Badge, Tag, Link, Icon, AlgerianFlag,
│  │                           # SectionHeading, Reveal, Disclosure
│  ├─ features/
│  │  ├─ hero/                 # HeroSection, HeroArtifact (annotated blueprint), InterestExplorer
│  │  ├─ projects/             # SelectedWorkSection, Wenari/Occibo/ClimateCraft/AetherWatch cards,
│  │  │                        # OtherWorkStrip, DisclosureFlow, ArchitectureExplorer
│  │  ├─ open-source/          # OpenSourceSection (Yak PRs on homepage)
│  │  ├─ philosophy/           # Engineering principles with real examples
│  │  ├─ experience/           # Experience ledger + education
│  │  ├─ capabilities/         # Tools & foundations matrix
│  │  ├─ beyond-code/          # ENGin, meaningful tech, languages
│  │  ├─ recognition/          # Testimonial + document library + preview dialog
│  │  └─ contact/              # Copy-email with fallback + live local time
│  ├─ pages/
│  │  ├─ HomePage/             # Composes all homepage features
│  │  ├─ work/                 # WenariPage, OcciboPage, ClimateCraftPage
│  │  ├─ open-source/          # YakPage
│  │  └─ NotFoundPage/
│  ├─ content/                 # Single source of truth (typed data)
│  │  ├─ profile.ts, navigation.ts, projects.ts, openSource.ts
│  │  ├─ principles.ts, experience.ts, capabilities.ts, beyondCode.ts
│  │  ├─ documents.ts (with recommendation), wenari.ts, occibo.ts, climatecraft.ts
│  ├─ hooks/                   # useActiveSection, useScrolled, useReducedMotion,
│  │                           # useMediaQuery, useLocalTime, useCopyToClipboard
│  ├─ lib/                     # seo/Seo, motion/variants, utils (cx, url), constants
│  ├─ styles/                  # fonts.css, tokens.css, typography.css, global.css, animations.css
│  ├─ types/                   # Shared content interfaces
│  └─ test/                    # Vitest setup + render helpers
└─ e2e/                        # Playwright: portfolio, mobile, a11y (axe)
```

### Routes

| URL | Content |
| --- | --- |
| `/` | Complete professional overview (hero → work → open source → about/philosophy → experience → capabilities → beyond code → recognition → contact) |
| `/work/wenari` | Flagship case study: problem, what I built, interactive logical architecture, product decisions, real store screens, lessons |
| `/work/occibo` | Production SaaS case study: internship scope, six contributions, asset-pipeline + deletion workflows, signed records |
| `/work/climatecraft` | Climate & games case study: brief, dual-CO₂ simulation loop, effects, impact, maintenance practices |
| `/open-source/yak` | Compiler contribution notes: PR #871 and #872 (both open as of 29 Dec 2026), code specimens, approach, takeaways |
| `*` | Designed 404 page with `noindex, follow` metadata |

---

## Editing content

All copy and structured data live in `src/content/`:

- **Profile, hero, interests, blueprint annotations, socials** → `profile.ts`
- **Homepage work cards, freelance strip** → `projects.ts`
- **Yak pull requests and page copy** → `openSource.ts`
- **Experience and education** → `experience.ts`
- **Documents and recommendation** → `documents.ts`
- **Case-study deep content** → `wenari.ts`, `occibo.ts`, `climatecraft.ts`
- **Navigation and section ids** → `navigation.ts`

To replace a document: copy the new PDF into `public/documents/`, update `fileHref`, `downloadName`, `fileMeta`, `facts` and the preview page images (currently rendered images in `public/images/documents/`), and re-check the facts against the new PDF. To add a case study: add content data, a page under `src/pages/`, a lazy loader in `app/lazyPages.ts`, a route in `app/router.tsx`, an entry in `public/sitemap.xml`, and `routePreloaders`.

### Design tokens

- **Surfaces:** parchment `#F7F5EF`, low `#F0EDE4`, container `#E8E4D8`, elevated `#FCFBF7`
- **Ink:** charcoal `#20211F`, graphite `#555651`
- **Accents:** terracotta primary `#9F3C16` (hover `#5C1900`), decorative terracotta `#C85A32`, sage `#2D5A43` on `#E3ECE7`
- **Hairlines:** `#D4D0C5`, strong `#B9B4A6`
- **Type:** Playfair Display (editorial serif), Poppins (UI/body), Spline Sans Mono (technical metadata); tabular numerals for dates and metrics
- Corner radii stay small (`2–14px`); depth comes from tonal steps and hairline rules, not shadows or glassmorphism.

---

## Motion & interaction system

Shared presets live in `src/lib/motion/variants.ts` (cubic-bezier `0.2, 0, 0, 1`, 120 ms state changes, 240 ms surfaces, 0.55–0.8 s reveals).

- **Hero** — CSS-choreographed entrance: masked line-by-line headline rise, staggered metadata/intro/CTAs/proof points/interest tabs, scale-settling blueprint figure. The blueprint's four numbered markers are real buttons that swap an `aria-live` note explaining how Merouane thinks about product, data, reliability and release.
- **Interest explorer** — WAI-ARIA tab pattern with roving tabindex, arrow/Home/End keys, animated note swap.
- **Header** — sticky translucent bar, scroll-progress hairline (`useScroll`), scroll-spy active underline (`aria-current="location"`), smooth hash navigation with header offset.
- **Mobile menu** — portalled full-screen drawer: focus trap, Escape to close, body scroll lock, focus restoration, staggered entrance, CV download, email and socials.
- **Work cards** — reveal on scroll, image zoom on hover, accessible expandable drawers (`aria-expanded` / `aria-controls`) with flow diagrams, animated ZIP comparison bar, and links to full case studies.
- **Wenari case study** — interactive architecture explorer (4 layers, pressed-state buttons, live inspector); product decisions ledger; store screenshot gallery.
- **Occibo case study** — two reliability flow diagrams + before/after archive size bar + document links.
- **Recognition** — native `<dialog>` document preview with page switching (English/German certificate), backdrop click, Escape, focus restoration; open-in-new-tab PDF and real download links.
- **Contact** — clipboard copy with success/error state, legacy fallback, visible + `role="status"` feedback, and a live Blida clock.
- **Reduced motion** — `MotionConfig reducedMotion="user"` strips transform animations, CSS transitions/animations collapse and delays are removed, and JS-driven behaviours (disclosure, tabs, explorer, dialog, counters/bars) check `useReducedMotion()`.

---

## Accessibility

- Target: **WCAG 2.2 AA**. Automated axe-core scans report **0 violations** on all five pages, the 404 page, and the open mobile menu.
- Semantic landmarks (`header`/`nav`/`main`/`footer`), skip link, one `h1` per page, logical heading order, section `aria-labelledby`.
- Keyboard: visible focus rings, full tab order, focus-trapped mobile dialog, native `<dialog>` modal previews, focus moved to `<main>` on client-side route changes, scrollable code specimens reachable by keyboard.
- Non-hover access: every hover affordance has a visible static counterpart (metrics, tags, links, focus styles).
- Text contrast: all body and small text pairs were checked through axe (no `color-contrast` violations); accent colours used decoratively are `aria-hidden`.
- Algerian flag: inline SVG with exact national flag geometry beside the text “Blida, Algeria” in hero, mobile menu, contact band and footer.

---

## Recognition documents & assets

### Documents (copied byte-for-byte from supplied PDFs)

| Public file | Source | Notes |
| --- | --- | --- |
| `public/documents/Merouane-Belmokhtar-CV.pdf` | `Merouane Belmokhtar CV 2027.pdf` | 1 page — **contains a phone number**; review before publishing |
| `public/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf` | `MEROUANE_BELMOKHTAR_internship_certificate.pdf` | 2 pages (English + German), issued 11 Dec 2026 |
| `public/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf` | `Merouane_Belmokhtar_RecommondationLetter_2026-12-19.pdf` | 1 page, dated 19 Dec 2026 |

Previews (`public/images/documents/*.webp`) are rasterised from the original PDFs; the PDFs themselves were not edited.

### Images

- **Hero blueprint, Occibo studio, ClimateCraft terrain, AetherWatch board, Wenari phone composition** — generated visuals supplied with the Stitch design drop, converted to responsive WebP.
- **Wenari product screens** (`public/images/wenari-screen-01…08.webp`) and wide store artwork — authentic Wenari store assets supplied in Downloads.
- **Wenari/Occibo/ClimateCraft/AetherWatch logos or app icons** — none were added beyond the supplied artwork.
- **Favicons/monogram** — generated editorial “M” mark in `public/`.

### Items to confirm / replace before or after publishing

1. **Google Play listing** — `https://play.google.com/store/apps/details?id=com.wenari.app` returned HTTP 404 during verification (on 29 Dec 2026), although the README and CV both cite it. Please confirm the correct package ID / live status.
2. **Occibo visuals** — no production screenshots were supplied, so the Occibo card and case study use the supplied generated visual and explicitly label it “Illustrative concept … not a screenshot of the production app.” Send approved real screenshots if you'd like them swapped in.
3. **CV phone number** — the authentic CV PDF includes `+213 562 745 735`. The website itself does not display it. Provide a redacted CV if you prefer not to publish it.
4. **Publication permission** — the recommendation letter and certificate are shown publicly with the MD's quotes; please confirm IndieKidz is happy for the signed PDFs (with company register details) to be publicly downloadable.
5. **Yak PR statuses** — both PRs were verified as **open** on 29 Dec 2026 via the GitHub API (`#871` and `#872`, the latter carrying the fix for issue `#849`). Update `prStatusVerifiedOn` / statuses in `src/content/openSource.ts` as they change.
6. **Wenari architecture diagram** — the interactive diagram is a *logical* view derived only from the documented stack; adjust copy if any detail differs from the private codebase.
7. **Illustrative ClimateCraft visual** — the homepage/case-study terrain image is illustrative artwork, not an in-game screenshot.

---

## Testing

**Unit / component (Vitest + Testing Library + jsdom)** — `src/**/*.test.{ts,tsx}`

- Header navigation hrefs, CV target/rel attributes, mobile menu modal semantics, focus trap wrap, Escape, scroll lock, focus restoration.
- InterestExplorer tab semantics, click updates, arrow/Home/End roving focus.
- CopyEmailButton: Clipboard API success, `execCommand` fallback, explicit error message.
- RecognitionSection: attributed quotes, document links, download filenames, preview dialog open / page switch / close.
- WenariFeatureCard disclosure + links; ArchitectureExplorer layer inspector.
- Router integration: homepage metadata/canonical, JSON-LD on case study, lazy page direct loads, browser-style back, 404 metadata.
- Content integrity: unique ids, real internal routes/files exist, all PDFs and previews present, PR URLs/shape.

**Browser (Playwright, Edge channel)** — `e2e/`

- `portfolio.spec.ts` — homepage console-error check, smooth section navigation + active state, case-study chain (Wenari → Occibo → ClimateCraft → Yak → Wenari), architecture explorer, disclosures, back/forward, 404, clipboard copy, PDF responses/download, preview dialog + Escape focus return, reduced-motion flow.
- `mobile.spec.ts` (390 px touch) — mobile menu focus/scroll lock/navigation, hero CTA + preview dialog, horizontal-overflow audit across all routes at 390 px and 360 px.
- `a11y.spec.ts` — axe-core WCAG 2.2 AA scan on all pages, 404, and open mobile menu.

Latest local runs (2026-12-29):

- `npm run typecheck` — passed
- `npm run lint` — passed (0 errors, 0 warnings)
- `npm run test` — **7 files, 22 tests passed**
- `npm run build` — passed
- `npm run test:e2e` — **17 passed** (Edge)

---

## Deployment notes

- `vercel.json` rewrites non-asset paths to `/index.html` for case-study deep links and sets cache headers (`immutable` for hashed `/assets` and `/fonts`, 7-day images, 1-day documents).
- Build command: `npm run build`; output directory: `dist`.
- `public/robots.txt` and `public/sitemap.xml` reference `https://merouanos.com`.
- No deployment, DNS or production configuration was changed as part of this work.
