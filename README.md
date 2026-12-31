# Merouane Belmokhtar — Portfolio

Recruiter-focused portfolio for **Merouane Belmokhtar**, Full-Stack Product Engineer. The site is
designed as a cool-white evidence index with near-black type, cobalt links and self-hosted
Schibsted Grotesk.

## Quick start

Requirements: Node.js 24+ and npm.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, bundle and prerender every content route
npm run preview   # http://localhost:4173
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run verify
npm run screenshots
npm run og
npm run agents    # regenerate agent files in dist/ (normally part of build)
npm run indexnow  # submit built URLs to IndexNow after deployment
```

Playwright and the screenshot/OG scripts use the locally installed Microsoft Edge
(`channel: 'msedge'`). `npm run screenshots` expects the production preview to be running.

## Routes and rendering

| Route | Content |
| --- | --- |
| `/` | Evidence-index hero, Wenari, Occibo / IndieKidz, ClimateCraft, Yak, “Also built”, About and contact |
| `/work/wenari` | Solo-built money tracker, product decisions, stack and release |
| `/work/occibo` | Internship work, smaller asset exports, verified deletion, account flows and monitoring |
| `/work/climatecraft` | Minecraft climate mod, game systems and release history |
| `/open-source/yak` | Two Yak pull requests, both verified open on 29 December 2026 |
| `*` | Accessible not-found page |

`src/app/routeObjects.tsx` is shared by React Router in the browser and the server renderer.
`npm run build` emits route HTML under `dist/`; the client hydrates those pages when JavaScript
is available. The visible content and links remain in the HTML when it is not.

## Stack and structure

- React 19, TypeScript 6, Vite 8 and React Router 7.
- CSS Modules and design tokens; Schibsted Grotesk and JetBrains Mono are self-hosted.
- Typed portfolio content in `src/content/portfolio.ts`, with detailed Wenari and Yak facts in
  `src/content/` and route metadata in `src/content/pageMetadata.ts`.
- `scripts/prerender.mjs` renders the homepage, four case studies and a static 404 document.
- `src/content/agentFiles.ts` and `scripts/generate-agent-files.mjs` generate `/llms.txt`,
  `/llms-full.txt`, `/profile.json`, `/feed.xml` and Markdown mirrors at build time.
- `scripts/og-template.html` and `scripts/generate-og.mjs` create the 1200×630 social card.
- `e2e/` covers links, keyboard interaction, responsive layouts, no-JavaScript output and axe-core.

## AI discovery

Generated agent files, structured data, crawler policy and the post-deployment IndexNow/search
console/profile checklist are documented in [`docs/ai-discoverability.md`](docs/ai-discoverability.md).

## Evidence and content notes

- Project sections each include a problem, contribution, image, key result, no more than three
  bullets and proof links.
- AetherWatch and the under-48-hour US client landing page stay in one-line “Also built” entries.
- The Occibo export result uses the repository-documented approximate figures: **~860 MB → ~150 MB**.
- The Wenari trace uses public product artwork and documented architecture only. The app source is
  not in this workspace, so the trace does not present a fabricated code excerpt.
- Yak pull request status is date-stamped in `src/content/openSource.ts`; re-check it before
  publishing future changes.
- No IndieKidz recommendation quote is included here.

## Deployment

The site is configured for static Vercel hosting. The build creates direct HTML files for each
listed route, so no SPA rewrite is required. This repository change does not deploy, commit or push.
