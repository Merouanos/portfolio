# Merouane Belmokhtar — Portfolio

Production portfolio for **Merouane Belmokhtar**, Full-Stack Product Engineer — live at [merouanos.com](https://merouanos.com).

A warm, product-led portfolio built with React, TypeScript, Vite, React Router and Motion. The first screen establishes the role, core stack, location, availability and direct paths to work, contact and CV; the rest documents shipped products, production engineering and compiler contributions.

---

## Quick start

Requirements: **Node.js 24+** and npm. Built and verified with Node 24.21, Vite 8, React 19 and TypeScript 6.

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
npm run test       # Vitest + Testing Library (23 tests)
npm run build      # production build
npm run verify     # typecheck + lint + unit tests + build

npm run build && npm run test:e2e   # Playwright browser tests (17 tests, axe-core included)
npm run screenshots                # breakpoint + flow screenshots → test-results/screens (needs preview server)
npm run og                         # regenerate public/og-image.png with Playwright + Edge
```

> Playwright and the capture/OG scripts use the locally installed Microsoft Edge (`channel: 'msedge'`), so no browser download is needed.

---

## Tech stack & architecture decisions

| Layer | Choice | Why |
| --- | --- | --- |
| Build | **Vite 8** + `@vitejs/plugin-react` | Fast, static-host-friendly output. |
| UI | **React 19** + **TypeScript 6 (strict)** | `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, unused-symbol checks; no `any` in app code. |
| Routing | **React Router 7** (`createBrowserRouter`) | Real URLs, back/forward, hash-section navigation, 404 route. |
| Styling | **Design tokens + CSS Modules** | Precise editorial typography and grid control with zero CSS-in-JS runtime. Tokens live in `src/styles/tokens.css`. |
| Typography | **Plus Jakarta Sans** (headings + body) + **JetBrains Mono** (technical accents) | One clean, consistent sans-serif for reading and headings, with mono reserved for code and compact metadata. Self-hosted Latin variable fonts, `font-display: swap`. |
| Motion | **motion/react** (`LazyMotion` + `m`) + CSS | Scroll reveals and interactive motion use an async 24 KB gzip feature chunk; the hero renders synchronously without an entrance animation. |
| Content | Typed data modules under `src/content/` | Sections render from typed records; adding a role, recommendation, document or project entry is a data edit. |
| State | Local component state + hooks only | No global state library; no fake contact form (direct email, phone and clipboard copy instead). |
| Testing | Vitest + Testing Library + Playwright + axe-core | Unit/component behaviour, desktop + mobile browser flows, automated WCAG 2.2 AA scans. |
| Hosting | Static Vercel deployment (`vercel.json`) | SPA rewrites for case-study URLs, long-lived caching for hashed assets/fonts. |

### Readability & typography

- Larger type scale: body 17 px / 1.72 line-height, secondary text 16 px, leads 18–21 px, labels lifted to 12–14 px; brighter secondary ink (`#4C4D48` on parchment).
- Plus Jakarta Sans keeps headings and paragraphs in one clear sans-serif family; JetBrains Mono is reserved for small metadata and code.
- All component font sizes were raised together (CSS Modules), so cards, timelines, dialogs, tables and forms share the more legible rhythm.

### Code splitting & performance strategy

- **All case-study routes are eager in the main bundle** for reliable cold deep links.
- **Homepage below-the-fold chapters** (`OpenSource`, `about` / philosophy, experience, capabilities, `BeyondCode`, `Recognition`, `Contact`) live in a separate `BelowFold` chunk loaded after first paint. The latest production build reports `34.6 KB` / `11.6 KB` gzip JS and `27 KB` / `4.8 KB` gzip CSS for that chunk.
- **Motion features are async** via `LazyMotion`; scroll reveals and dialogs activate once the feature chunk arrives.
- Suspense fallbacks are `null`; the hero and its local, preloaded product artwork render directly.
- Route changes fade in via CSS; the initial page has no opacity animation so LCP is never delayed.
- **Fonts**: self-hosted Latin variable fonts — Plus Jakarta Sans (27.7 KB) and JetBrains Mono (~39 KB). Only Plus Jakarta Sans is preloaded; the monospace face loads when needed.
- **Images**: WebP with responsive `srcset`/`sizes`, explicit dimensions and lazy loading below the fold. The hero uses the Wenari product artwork (`800/1024/1280`); the Wenari work card uses genuine store screens; Occibo uses an official story example (clearly labelled as product context, not a screenshot of my implementation); ClimateCraft uses an in-game CurseForge gallery capture. AetherWatch is represented by a factual, text-led architecture path rather than an invented dashboard.
- **Documents**: previews are pre-rendered WebP images of the real PDFs; no PDF viewer library is shipped.
- The only external links are user-triggered navigations (GitHub, LinkedIn, Upwork, Wenari, Play Store, CurseForge, live demos); zero third-party scripts or fonts are loaded at runtime.

### Current build notes

The latest local production build reports a `151.32 KB` gzip entry, an `11.57 KB` gzip `BelowFold` chunk and a `24.25 KB` gzip async Motion chunk. The redesigned layout and asset set have **not** had a fresh Lighthouse run yet; earlier Lighthouse scores described a previous version and should not be treated as current results.

---

## Project structure

```
.
├─ index.html                  # Static metadata, JSON-LD (telephone + Person), font/image preloads, noscript
├─ public/
│  ├─ documents/               # Original PDFs (byte-identical copies)
│  ├─ images/                  # Genuine product/gameplay material + documents/ page previews
│  ├─ fonts/                   # Plus Jakarta Sans, JetBrains Mono (woff2, Latin)
│  ├─ favicon* / icon-*.png    # Monogram icons
│  ├─ og-image.png             # 1200×630 social card (Plus Jakarta Sans)
│  ├─ robots.txt, sitemap.xml, site.webmanifest
├─ scripts/
│  ├─ generate-og.mjs + og-template.html   # Renders public/og-image.png
│  └─ capture.mjs              # Breakpoint, case-study, interactive-state captures + overflow audit
├─ src/
│  ├─ main.tsx
│  ├─ app/
│  │  ├─ App.tsx, router.tsx   # Eager routes: /, work/wenari, work/occibo, work/climatecraft, open-source/yak, *
│  │  ├─ motionFeatures.ts     # Async Motion features (domAnimation)
│  │  └─ providers/AppProviders.tsx
│  ├─ components/
│  │  ├─ layout/               # AppLayout, Header, MobileMenu, Footer, ScrollManager,
│  │  │                        # CaseStudyLayout, CaseSection
│  │  └─ ui/                   # Button, Badge, Tag, Link, Icon, AlgerianFlag,
│  │                           # SectionHeading, Reveal, Disclosure
│  ├─ features/
│  │  ├─ hero/                 # Compact role, availability, proof points and Wenari feature
│  │  ├─ projects/             # Distinct project presentations, OtherWorkStrip, DisclosureFlow,
│  │  │                        # ArchitectureExplorer
│  │  ├─ open-source/          # Yak PR band on homepage
│  │  ├─ philosophy/ experience/ capabilities/ beyond-code/
│  │  ├─ recognition/          # Featured letter quote, LinkedIn recommendations, document library,
│  │  │                        # preview dialog
│  │  └─ contact/              # Copy email + fallback, phone, socials, CV links, live local time
│  ├─ pages/
│  │  ├─ HomePage/             # HomePage (hero + work) + BelowFold (lazy chunk)
│  │  ├─ work/                 # WenariPage, OcciboPage, ClimateCraftPage
│  │  ├─ open-source/YakPage/
│  │  └─ NotFoundPage/
│  ├─ content/                 # Typed single source of truth
│  │  ├─ profile.ts, navigation.ts, projects.ts, openSource.ts
│  │  ├─ principles.ts, experience.ts, capabilities.ts, beyondCode.ts
│  │  ├─ documents.ts, recommendations.ts (Rohit letter + Thomas Buro + Kostiantyn Popov)
│  │  └─ wenari.ts, occibo.ts, climatecraft.ts
│  ├─ hooks/                   # useActiveSection, useScrolled, useReducedMotion,
│  │                           # useMediaQuery, useLocalTime, useCopyToClipboard
│  ├─ lib/                     # seo/Seo, motion/variants, utils (cx, url), constants
│  ├─ styles/                  # fonts.css, tokens.css, typography.css, global.css, animations.css
│  ├─ types/
│  └─ test/
└─ e2e/                        # portfolio.spec.ts, mobile.spec.ts, a11y.spec.ts
```

### Routes

| URL | Content |
| --- | --- |
| `/` | Hero, selected work (Wenari, Occibo, ClimateCraft, AetherWatch, freelance strip), then a separate below-the-fold chunk: open source, philosophy, experience, capabilities, beyond code, recognition, contact |
| `/work/wenari` | Flagship case study: web app + Google Play links, product decisions, interactive logical architecture, real store screens, lessons |
| `/work/occibo` | IndieKidz internship case study: six contributions, asset pipeline + deletion workflows, signed records, and a note that the public product is described as in development/internal testing |
| `/work/climatecraft` | Climate & games case study: brief, dual-CO₂ loop, effects, collaboration with founder + The Hunter, maintenance practices and an authentic in-game capture |
| `/open-source/yak` | PR #871 and #872 (both open as of 29 Dec 2026), code specimens, approach, takeaways |
| `*` | Designed 404 page with `noindex, follow` |

---

## Editing content

All copy and structured data live in `src/content/`:

- **Profile, phone, hero, availability, socials** → `profile.ts`
- **Homepage work cards, freelance strip** → `projects.ts`
- **Recommendations** → `recommendations.ts` (featured signed letter + verbatim LinkedIn recommendations) and `documents.ts` (PDF metadata, facts, previews)
- **Yak pull requests and page copy** → `openSource.ts`
- **Experience and education** → `experience.ts`
- **Case-study deep content** → `wenari.ts`, `occibo.ts`, `climatecraft.ts`
- **Navigation and section ids** → `navigation.ts`

To replace a document: copy the new PDF into `public/documents/`, update `fileHref`, `downloadName`, `fileMeta`, `facts` and the rendered previews in `public/images/documents/`, then re-check the facts. To add a case study: add content data, a page under `src/pages/`, a route in `app/router.tsx`, and an entry in `public/sitemap.xml`.

### Design tokens

- **Surfaces:** parchment `#F7F5EF`, low `#F0EDE4`, container `#E8E4D8`, elevated `#FCFBF7`
- **Ink:** charcoal `#20211F`, graphite `#4C4D48`
- **Accents:** terracotta primary `#9F3C16` (hover `#5C1900`), decorative terracotta `#C85A32`, sage `#2D5A43` on `#E3ECE7`
- **Hairlines:** `#D4D0C5`, strong `#B9B4A6`
- **Radii:** 2–14 px, tonal layering instead of heavy shadows or glassmorphism.

---

## Motion & interaction system

Shared presets live in `src/lib/motion/variants.ts` (cubic-bezier `0.2, 0, 0, 1`; 120 ms state, 240 ms surfaces, 0.55–0.8 s reveals).

- **Hero** — concise product-led introduction with role, stack, Blida / UTC+1, remote and B2B availability, work/contact/CV links, three proof links and genuine Wenari product artwork.
- **Header** — sticky solid bar, scroll-progress rule, scroll-spy underline (`aria-current="location"`), smooth section scrolling; desktop nav collapses below 920 px and the header CTA hides below 520 px (available in the drawer and hero).
- **Mobile menu** — portalled full-screen dialog: focus trap, Escape, scroll lock, focus restoration, staggered items, CV download, email and socials.
- **Work cards** — scroll reveals, image zoom, accessible expandable drawers with flow diagrams and animated ZIP comparison bars.
- **Wenari case study** — four-layer architecture explorer with live inspector; decisions ledger; store screenshot gallery.
- **Recognition** — featured signed-letter quote; two LinkedIn recommendations shown verbatim with expandable full text; native `<dialog>` preview of the original PDFs with page switcher (English/German certificate), backdrop click, Escape and focus return.
- **Contact** — email + phone, clipboard copy with success/error and fallback, `role="status"` feedback, live Blida clock.
- **Reduced motion** — `MotionConfig reducedMotion="user"`, CSS animation/transition collapse with zero delays, and `useReducedMotion` branches in JS-driven UI.

---

## Accessibility

- Target **WCAG 2.2 AA**; axe-core reports **0 violations** on all five pages, the 404 page and the open mobile menu.
- Semantic landmarks, skip link, one `h1` per page, logical heading order, section `aria-labelledby`, visible focus rings.
- Modal mobile drawer and native document dialog: focus trapping, Escape to close, focus restoration; focus moves to `<main>` on client-side route changes.
- Keyboard-scrollable code specimens (`tabIndex={0}` with labels) and full keyboard access to all interactive controls (no hover-only content).
- Algerian flag SVG (official geometry) paired with visible “Blida, Algeria” text in hero, drawer, contact and footer; the hero states UTC+1 directly.

---

## Recognition documents & assets

### Documents (copied byte-for-byte from supplied PDFs)

| Public file | Source | Notes |
| --- | --- | --- |
| `public/documents/Merouane-Belmokhtar-CV.pdf` | `Merouane Belmokhtar CV 2027.pdf` | 1 page — phone number approved for publication |
| `public/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf` | `MEROUANE_BELMOKHTAR_internship_certificate.pdf` | 2 pages (English + German), issued 11 Dec 2026 |
| `public/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf` | `Merouane_Belmokhtar_RecommondationLetter_2026-12-19.pdf` | 1 page, dated 19 Dec 2026 |

Previews (`public/images/documents/*.webp`) are rasterised from the original PDFs; the PDFs were not edited.

### Recommendations

- **Rohit Turambekar** (Founder & Managing Director, IndieKidz GmbH) — quotes from the signed letter; “Signed reference” badge; original PDF linked.
- **Dr.-Ing. Thomas M. Buro** (Founder, ReduceCO2Now · Project 2042) — LinkedIn recommendation (19 Aug 2026) shown verbatim with expandable full text; source of the ClimateCraft collaboration / “Hunter” details.
- **Kostiantyn Popov** (Data Science Student, Comenius University) — LinkedIn recommendation (25 Sep 2026) shown verbatim with expandable full text; also excerpted in the ENGin volunteering card.

### Images & fonts

- The previous generated/illustrative hero and project mockups have been removed. Project visuals now use genuine product material or a restrained, labelled CSS/text composition.
- Wenari: supplied product/store artwork (`wenari-screen-01…05, 08`, wide artwork) from the public listing.
- Occibo: official story artwork from Occibo’s public examples. It is shown only as product context, not as a screenshot of Merouane’s implementation.
- ClimateCraft: authentic gameplay capture sourced from the [CurseForge gallery](https://www.curseforge.com/minecraft-bedrock/addons/climatecraft/gallery).
- AetherWatch: a text-based architecture flow based on the described Arduino/simulator, API, database, Socket.IO and React dashboard.
- Fonts sourced from Fontsource packages into `public/fonts/` (Plus Jakarta Sans and JetBrains Mono — Latin variable fonts; the Plus Jakarta Sans OFL license is included).
- `og-image.png` is rendered from the social-card template with Playwright + Edge; favicons and PWA icons follow the design tokens.

### Items to confirm / replace

1. **Occibo status** — the public site describes Occibo as in development/internal testing. The case study now states this explicitly and describes the internship work without implying general public availability; update the note if the public status changes.
2. **Publication permission** — the signed certificate and recommendation letter are publicly downloadable; please confirm IndieKidz is happy for them (and the company register details) to stay public.
3. **Play Store link** — `https://play.google.com/store/apps/details?id=com.wenari.app` is included as provided and confirmed by you, but both automated fetch and a direct browser visit from this environment returned Google Play’s “Not Found” 404 on 29 Dec 2026. I have left the URL unchanged; re-check the listing/package ID from its target region. The web app `https://wenari-mobile.vercel.app/` was verified (HTTP 200).
4. **Yak PR statuses** — both PRs were verified as **open** on 29 Dec 2026 (`#871`, and `#872` which carries the fix for issue `#849`). Update `prStatusVerifiedOn` / statuses in `src/content/openSource.ts` when they change.
5. **Wenari architecture diagram** — a logical view derived from the documented stack; adjust copy if any detail differs from the private codebase.

---

## Testing

**Unit / component (Vitest + Testing Library + jsdom)** — `src/**/*.test.{ts,tsx}`

- Header links, CV target/rel, mobile menu modal semantics, focus-trap wrap, Escape, scroll lock, focus restoration.
- Homepage role, availability, stack, proof links, product artwork and above-the-fold CTAs.
- CopyEmailButton: Clipboard API success, `execCommand` fallback, explicit error.
- RecognitionSection: featured letter quotes, both LinkedIn recommendations + expandable full text, document links/downloads, preview dialog open/page switch/close.
- WenariFeatureCard (case-study link, web app + Google Play links, disclosure) and ArchitectureExplorer inspector.
- Router integration: homepage metadata/canonical, phone links, JSON-LD, direct case-study renders, back navigation, 404 metadata.
- Content integrity: unique ids, real internal routes/files exist, PDFs + previews present, PR URLs/status shape.

**Browser (Playwright, Edge channel)** — `e2e/`

- `portfolio.spec.ts` — homepage error check, smooth section navigation + active state, full case-study chain + history, architecture explorer, disclosures, 404, clipboard copy, PDF responses/download, preview dialog + Escape focus return, LinkedIn recommendations + Wenari/Play links + phone checks, reduced-motion flow.
- `mobile.spec.ts` (390 px touch) — mobile menu focus/scroll lock/navigation, hero CTA + preview dialog, horizontal-overflow audit across all routes at 390 px and 360 px.
- `a11y.spec.ts` — axe-core WCAG 2.2 AA scan on all pages, 404, and open mobile menu.

Latest local runs (29 December 2026):

- `npm run typecheck` — passed
- `npm run lint` — passed (0 errors, 0 warnings)
- `npm run test` — **6 files, 23 tests passed**
- `npm run build` — passed
- `npm run test:e2e` — **17 passed** (Edge)

---

## Deployment notes

- `vercel.json` rewrites non-asset paths to `/index.html` for case-study deep links and sets cache headers (`immutable` for hashed `/assets` and `/fonts`, 7-day images, 1-day documents).
- Build command: `npm run build`; output directory: `dist`.
- `public/robots.txt` and `public/sitemap.xml` reference `https://merouanos.com`.
- No deployment, DNS or production configuration was changed as part of this work.
