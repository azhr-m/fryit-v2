# Fry It — website

Mobile-first site for Fry It (takeaway & delivery, Satellite Town, Gujranwala).
Next.js 16 App Router + TypeScript, plain CSS tokens, no animation library. The design spec is in [design_handoff_fryit_website/](design_handoff_fryit_website/README.md).

It builds to a **fully static site** (`output: 'export'`): plain HTML/CSS/JS/images in `out/`, no Node.js needed on the server.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # -> out/
npm run preview   # serve out/ at http://localhost:3123 to check the static build
```

## Deploy to cPanel

1. `npm run package`: builds `out/`, audits it for SEO mistakes and zips its contents (including `.htaccess`) into `fryit-public_html.zip`.
2. In cPanel File Manager, open `public_html/`, upload the zip, then right-click it and choose Extract. Delete the zip afterwards.
3. Check `/`, `/menu/`, `/menu/burgers/`, `/guides/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/menu.json` and `/og.png`.

4. Run `npm run indexnow` to tell Bing and other IndexNow search engines about the new pages.

5. Run `npm run mcp:test -- https://fryit.pk/mcp.php` to check the MCP server. It needs PHP 7.2 or later on the host and reads its prices from `/menu.json`.

For later updates, run `npm run package` again and re-upload the zip. Delete the old `_next/` folder first so stale files don't pile up.

**How images work:** next/image can't optimise at request time on a static host. Instead, `scripts/optimize-images.mjs` runs before `dev`/`build` and writes WebP files at 384/640/828/1200/1920px to `public/img/`, and `lib/imageLoader.ts` points `<Image>` at them. To change a photo, replace the file in `assets/images/` under the same name and rebuild.

## Where things live

| What | Where |
|---|---|
| Business facts (address, phones, hours, delivery areas…) | `data/business.ts` |
| Menu + prices + photos (bump `menuUpdated` when prices change) | `data/menu.ts` |
| Menu pages: `/menu/` and `/menu/<slug>/` titles, intros and Q&A (prices are looked up from `data/menu.ts`) | `data/menuPages.ts`, `app/menu/` |
| Per-page title, description, canonical and share tags | `lib/metadata.ts` |
| Guides under `/guides/`: search topics, tables and Q&A (prices and hours are looked up) | `data/guides.ts`, `app/guides/` |
| SEO plan, target searches and content calendar | [SEO.md](SEO.md) |
| FAQ copy (visible section + `FAQPage` JSON-LD) | `data/faq.ts` |
| Design tokens + all styles | `app/globals.css` |
| JSON-LD (Restaurant, Organization, WebSite, Menu, FAQPage, BreadcrumbList) | `lib/jsonld.ts` |
| `llms.txt` / `llms-full.txt` / `menu.json` | `lib/llms.ts`, `app/*/route.ts` |
| OG image, apple icon, 192/512 PNG icons (rendered to files at build) | `app/og.png/`, `app/apple-icon.png/`, `app/icon-*.png/` |
| Content Security Policy: allowed script hosts (added to each page after the build) | `scripts/add-csp.mjs` |
| Apache config (MIME types, caching, compression, 404, HTTPS) | `public/.htaccess` |

Everything (page, JSON-LD, llms.txt, menu.json, stats) is generated from the `data/` files, so a price change happens in one place.

## Environment

The domain (`https://fryit.pk`) is set in `data/business.ts` as `siteUrl` and drives canonical, sitemap, robots, OG and JSON-LD URLs. `.htaccess` redirects http and www to it.

No env file is needed.

Analytics: `gtmId` in `data/business.ts` loads Google Tag Manager, which loads GA4. Production builds only. Order-link clicks (call, WhatsApp, directions) are sent as `generate_lead`. Never put customer details in a link's `href`: GA4 records outbound link URLs.

## Before launch: get these from the client

Fields are `null` in `data/business.ts` until they're confirmed. The site, FAQ and structured data adapt once they're filled in.

- [x] Opening hours → `openingHours`
- [x] Delivery area and payment methods → `deliveryAreas`, `paymentMethods`
- [ ] Delivery fee and minimum order → `deliveryFee`, `minimumOrder`
- [ ] Geo-coordinates → `geo` (adds `geo.position`/`ICBM` meta + JSON-LD `geo`)
- [x] Instagram, Facebook and TikTok URLs → `sameAs`
- [ ] FAQ answers in `data/faq.ts`
- [ ] Real photos still needed for the pasta cover/items, and curly and loaded fries. The current item photos are 640px; 1200px+ versions would look sharper on large screens

## Deliberate deviations from the handoff

- **Text-bearing terracotta fills use `#AF5F2B`** (`--accent-fill`) instead of `#C67139`. White 15px text on `#C67139` is 3.6:1, which fails WCAG AA. `#AF5F2B` is 4.67:1. `#C67139` is still used for the progress line, step circles and other non-text accents.
- **The hero is a static two-column layout** (copy + CTAs, photo stack of menu items). Its price tags are looked up from `data/menu.ts` by item name, so renaming one of those three items fails the build on purpose.
- **FAQ is always expanded** (no accordion), so the Q&A is visible to readers and answer engines.
