# Nexus

The standalone product website for **Nexus**, a collaborative financial wellness and planning platform for individuals and couples, built by **Axion Ventures**.

Nexus is in development. It is not a bank, does not accept deposits and does not offer financial products. This site introduces the product philosophy, explains what is being designed, and routes enquiries to Axion Ventures. There is no sign-up or waitlist.

## Stack

- [Astro](https://astro.build) 7 with TypeScript (strict), fully static output
- No UI framework and no client-side JavaScript
- Self-hosted variable fonts: Outfit (display) and Archivo (body), latin subsets
- Cloudflare Pages compatible as plain static assets

## Commands

| Command         | Action                                        |
| --------------- | --------------------------------------------- |
| `pnpm install`  | Install dependencies                          |
| `pnpm dev`      | Start the dev server at `localhost:4321`       |
| `pnpm build`    | Build the production site to `dist/`           |
| `pnpm preview`  | Preview the production build locally          |
| `pnpm check`    | Run Astro and TypeScript diagnostics          |

npm and yarn work too; the repository pins pnpm through `packageManager`.

## Structure

```
.
├── public/                  Static assets copied as-is
│   ├── fonts/               Self-hosted woff2 subsets and their OFL licences
│   ├── _headers             Cloudflare Pages security and cache headers
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og.png               1200x630 social card
│   └── llms.txt             Concise machine-readable product summary
├── references/              Approved brand reference (not used by the build)
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── HeroPaths.astro   Hero route artwork
│   │   ├── Logo.astro       Route mark and wordmark
│   │   ├── MergePaths.astro Individual and shared path diagram
│   │   └── SportIcon.astro  Goals, agreements and resilience icons
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── robots.txt.ts
│   │   └── sitemap.xml.ts
│   ├── styles/global.css
│   └── config.ts
├── astro.config.mjs
└── package.json
```

## Design system

The identity is recreated from the approved reference in `references/` and carried through the site as a small set of tokens and motifs.

- **Colour:** electric blue `#2C35E5`, vibrant lime `#DDFB6E`, deep ink `#141333`, warm off-white `#FAF4F0`, with purple `#9C8CFF` and peach `#FF9E7D` for individual paths.
- **Type:** Outfit 800 for display and headings, Archivo for body and UI.
- **Motifs:** the interconnected route mark, converging path lines with dashed centres, sparks, wavy section edges and lime underlines.
- **Restraint:** flat colour only. No gradients, glows, invented dashboards, testimonials or metrics.

The mark is a single route that forms an N with a node at each end. It is reused in the header, footer, favicon and social card.

## Content and configuration

- `src/config.ts` holds the site name, descriptions, parent company, contact route and parent URL.
- `astro.config.mjs` holds the canonical origin as `site`. **It is currently provisional (`https://nexus.axionventures.com.au`).** Change it to the real deployment URL before publishing. Canonical tags, Open Graph URLs, the sitemap and robots.txt all follow it.
- Homepage structured data (Organization, WebSite, SoftwareApplication, FAQPage) is generated in `src/pages/index.astro`.
- Capability claims are deliberately high level. They are drawn from the existing Nexus product documentation (shared planning, individual sanctuary, consent-based agreements, resilience and adaptive check-ins) and are always framed as intended, not available.

## Enquiries and availability

The site has no account sign-up or waitlist. Contact calls to action link to the existing Axion Ventures contact route: `https://axionventures.com.au/contact?topic=nexus`.

The approved availability label is: In development. No account is available to open.

The updates form posts to the local `/api/newsletter` route. `public/_worker.js` forwards the email address to the Axion double opt-in newsletter intake at `https://axionventures.com.au/api/newsletter` with `source=nexus-landing` and `interests=products`. No Resend key is stored in this repository or project. Confirmation, list membership and unsubscribe are handled by the Axion Worker and Resend. `public/_routes.json` limits the Pages Function to `/api/newsletter`.

## Provisional details and integration requirements

| Item             | Current value                          | Requirement                                              |
| ---------------- | -------------------------------------- | -------------------------------------------------------- |
| Production domain | `nexus.axionventures.com.au` (provisional) | Confirm the domain, then update `site` in `astro.config.mjs` |
| Contact route     | `https://axionventures.com.au/contact?topic=nexus` | Confirm final URL if the Axion site moves                |
| Analytics         | None                                   | Decide whether any is wanted, with consent where required  |
| Social profiles   | None                                   | Add handles to metadata and structured data if they exist  |

## SEO, AEO and GEO

- Unique title, description, canonical URL, Open Graph and Twitter metadata
- JSON-LD for the organisation, website, software application and FAQ
- Generated `sitemap.xml` and `robots.txt`
- `llms.txt` for answer engines and agents
- Semantic headings and direct product definitions in the copy
- Social card at `public/og.png` (1200x630)

## Deployment

Cloudflare Pages:

- Build command: `pnpm build`
- Output directory: `dist`
- No adapter is needed because the output is fully static.
- `public/_headers` is copied to `dist/_headers` and applies security and font-cache headers.
- `public/_worker.js` is copied to `dist/_worker.js` and handles `/api/newsletter` as the Pages Function.
- `public/_routes.json` is copied to `dist/_routes.json` and restricts the Function to `/api/newsletter`.

Deploy with `npx wrangler pages deploy dist --project-name nexus-landing` and bind `nexus.axionventures.com.au` to that project.

## Verification

- `pnpm build` and `pnpm check` pass with no errors or warnings.
- Rendered and inspected at 320, 390, 768, 1024 and 1440 px through the Chrome DevTools protocol. No horizontal overflow at any width.
- No client-side JavaScript is emitted; the only script in the built page is the JSON-LD block.
- Text colour pairs meet WCAG AA contrast, including small text at reduced opacity.
- The 404 page is branded and marked `noindex`.

## Outstanding requirements

- Confirm the production domain.
- Legal review of the banking and regulatory statements before public launch.
- Add social profile URLs to the structured data if they exist.
- Deploy the site. This repository has not been deployed anywhere.
- Dependency audit: Astro 7.5.3 can pull build-time advisories in `svgo`/`domutils`. Track upstream fixes rather than forcing a downgrade.

## References

`references/` contains the approved brand reference supplied for this build. It is a design input and is not used by the site at runtime.
