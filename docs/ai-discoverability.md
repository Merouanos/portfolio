# AI discoverability and indexing

The portfolio publishes structured, agent-readable versions of its existing content. Everything in
this repository is generated at build time from the same typed content modules as the site, so the
files cannot drift from the visible portfolio.

## Generated at build time

`npm run build` runs `scripts/generate-agent-files.mjs` after prerendering. It calls
`src/content/agentFiles.ts` and writes:

| File | Purpose |
| --- | --- |
| `/llms.txt` | Concise index for AI assistants: quotable bio, case studies, Markdown mirrors, contact details and machine-readable files. |
| `/llms-full.txt` | Complete Markdown mirror of every live page. |
| `/profile.json` | Structured profile: identity, contact, location, availability, skills, languages, experience, education, projects, open source, recognition, documents, FAQ and page index. |
| `/index.md`, `/work/*.md`, `/open-source/yak.md` | Markdown mirror of each live HTML route, with canonical front matter. |
| `/feed.xml` | Atom feed listing the four case studies with links to their HTML and Markdown versions. |

Each live route also declares its Markdown mirror through
`<link rel="alternate" type="text/markdown">` and the site-wide feed through
`<link rel="alternate" type="application/atom+xml">`. The 404 page omits both.

Structured data on `/` includes a `FAQPage` node matching the visible recruiter FAQ in
`src/content/faq.ts`. The shared `Person` node includes verified `worksFor`, `hasOccupation`,
`seeks`, `knowsAbout` and `disambiguatingDescription` fields. `src/content/pageMetadata.ts` remains
the single source of truth for both `Seo` and `scripts/prerender.mjs`.

`public/robots.txt` explicitly allows major search and AI crawlers while keeping the general
`User-agent: *` rule and sitemap.

## In-repo IndexNow support

- Key: `459f1e99a70a611c0001d5f578c66b75`
- Hosted key file: `/459f1e99a70a611c0001d5f578c66b75.txt` (in `public/`)
- Submission script: `scripts/indexnow.mjs`, run with `npm run indexnow`
- Dry run: `npm run indexnow -- --dry-run`

The script submits the live URLs from `dist/sitemap.xml` (falling back to `public/sitemap.xml`) to
the shared IndexNow endpoint. Run it only after deploying, once the key file is publicly reachable at
`https://merouanos.com/459f1e99a70a611c0001d5f578c66b75.txt`.

## External actions (need account access)

These steps cannot be completed from the repository alone:

1. **Deploy and verify assets.** After deployment, check `/llms.txt`, `/llms-full.txt`,
   `/profile.json`, `/feed.xml`, the Markdown mirrors, `/robots.txt`, `/sitemap.xml` and the IndexNow
   key file return HTTP 200 with the expected content types.
2. **Google Search Console.** Verify `merouanos.com` (DNS or HTML verification), submit
   `https://merouanos.com/sitemap.xml`, and use URL Inspection on `/` and the four case-study routes.
3. **Bing Webmaster Tools.** Add and verify `merouanos.com` (or import from Search Console), submit
   the sitemap, and run `npm run indexnow` after deployment. Keep the IndexNow key file in place.
4. **Corroborating profiles.** Align the name and title (`Merouane Belmokhtar — Full-Stack Product
   Engineer`) across LinkedIn, GitHub and Upwork; add the portfolio URL and relevant case-study links
   to bios, featured links or profile READMEs. Consider short original posts about Wenari, Occibo or
   Yak that link back to the case studies.
5. **Optional MCP server.** A remote MCP server is not included or deployed here: it needs a hosted
   endpoint, transport/auth choices and deployment credentials. `/profile.json`, `/llms.txt` and the
   Markdown mirrors already expose the same verified facts to agents in the meantime.

The Google Play pending state is unchanged: the existing listing link and "live on Google Play"
wording stay as they are until approval.
