# Handoff: Fry It — Landing Page (Next.js)

## Overview
A single-page, mobile-first marketing site for **Fry It**, a takeaway & delivery fast-food kitchen in Satellite Town, Gujranwala, Pakistan. Goals: show the full menu with prices, and get people to **call or WhatsApp an order** in as few taps as possible. **~95% of traffic is mobile**, so build and test mobile first.

## About the Design Files
The files in `design/` are **design references built in HTML**. They show the intended look, copy and motion. They are not production code. Recreate them in **Next.js (App Router, TypeScript)**. Don't port the HTML runtime (`support.js`, `image-slot.js`, the `.dc.html` format). Open `design/Fry It Website.dc.html` in a browser to see the reference. It needs the sibling files in `design/`.

## Fidelity
**High-fidelity.** Colors, type, spacing, copy and motion are final. Match them closely. Photos are **stand-in Unsplash images**. The client will replace them with their own food photography.

## Recommended stack
- Next.js 15+ App Router, TypeScript, React Server Components by default. Mark only the interactive bits `"use client"` (header, scroll-expand sections, count-up, steps line).
- Styling: Tailwind CSS v4 or CSS Modules, whichever you prefer. Put the tokens below in CSS variables.
- Fonts: `next/font/google`, with **Caprasimo** (400) for headings and **Figtree** (400/600/700/800) for body. Use `display: 'swap'` and expose them as `--font-heading` / `--font-body`.
- Images: `next/image` with explicit `sizes`, AVIF/WebP, `priority` on the hero only, blur placeholders.
- Motion: **Framer Motion** (`motion`), or plain `IntersectionObserver` + `requestAnimationFrame`. Honor `prefers-reduced-motion` everywhere (`useReducedMotion`).
- Static generation: the whole page is static (`export const dynamic = 'force-static'`). Keep menu data in `data/menu.ts` so the page, the JSON-LD and `llms.txt` all come from one source.
- Deploy to Vercel. Target Lighthouse mobile ≥ 95 on all four categories. Target LCP < 2.0s, CLS < 0.05 and INP < 200ms on a mid-range Android over 4G.

## Business data (single source of truth)
```ts
export const business = {
  name: 'Fry It',
  tagline: 'Hot, fast, handed over.',
  service: 'Takeaway & Delivery',
  cuisines: ['Burgers', 'Wraps', 'Fries', 'Pasta', 'Wings'],
  address: { street: '204-C Main Market', area: 'Satellite Town', city: 'Gujranwala', region: 'Punjab', country: 'PK' },
  phones: ['+923003646405', '+923111146405'],   // display: "0300 - 36 46 405", "0311 - 11 46 405"
  whatsapp: '923003646405',                      // wa.me link
  currency: 'PKR',
};
export const menu = [
  { name: 'Chicken Burgers', items: [['Zinger', 490], ['Fillet', 450], ['Grill', 520]] },
  { name: 'Beef Burgers',    items: [['Smash', 590], ['Patty', 540], ['Classic', 510]] },
  { name: 'Wraps',           items: [['Grill Wrap', 470], ['Tortilla Wrap', 430], ['Crispy Wrap', 450]] },
  { name: 'Fries',           items: [['Plain', 160], ['Curly', 260], ['Loaded', 410]] },
  { name: 'Pasta',           items: [['Alfredo', 560], ['Penne', 520], ['Red Sauce', 490]] },
  { name: 'Wings',           items: [['Crispy · 6 pc', 450], ['Honey · 6 pc', 490]] },
];
```
**Ask the client before launch:** opening hours, delivery radius or areas, delivery fee, minimum order, geo-coordinates, domain, Google Business Profile URL, Instagram and Facebook URLs. These feed the structured data below. Don't invent them.

## Design Tokens
| Token | Value | Use |
|---|---|---|
| ink | `#000000` | text, borders, dark sections, scrolled header |
| paper | `#FFFFFF` | light sections, cards |
| cream (`--color-bg`) | `#F5EAD8` | logo coin |
| accent (terracotta) | `#C67139` | price pills, CTA button, progress line |
| accent-600 | `#B2622D` | CTA hover, footer icon circles |
| accent-700 | `#8C491A` | eyebrow labels, item counts, outer flame on light |
| accent-400 | `#F6A06B` | inner flame |
| accent-300 | `#FFC6A5` | eyebrows and hover links on black |
| neutral-800 | `#474238` | body copy on white, photo fallback bg |
| neutral-200 | `#EEE7DB` | menu row dividers |

Type: headings Caprasimo 400. Body Figtree. Eyebrow labels are Figtree 800, 14–15px, uppercase, letter-spacing 0.16–0.2em.
Fluid sizes: H1 `clamp(44px, min(8vw,10vh), 112px)` with line-height 0.95. H2 `clamp(40px, 5.5vw, 72px)` with line-height 1. Stat numbers `clamp(64px, 8vw, 104px)`.
Section padding: horizontal `clamp(24px, 5vw, 72px)`, vertical `clamp(72px, 10vw, 140px)`. Max content width 1200px.
Radii: pills 999px. Cards 24px (top-right animates to 96px on desktop hover). Hero/band inset card 36–40px, animating to 0.
Borders: 3px solid black on cards. No drop shadows except the scrolled header (`0 8px 24px rgba(0,0,0,.25)`).
Easing: `cubic-bezier(.2,.7,.2,1)`, 300–600ms. **Nothing bounces.**

## Logo
A cream circle "coin" holds a two-layer flame: outer flame accent-700, inner flame accent-400. Next to it is the wordmark "Fry It" in Caprasimo. The flame SVG paths are in the design file. Search for `M28 2 C 40 18`. Ship it as `components/Logo.tsx` and also export `/public/icon.svg`, `apple-icon.png` (180), `icon-192.png`, `icon-512.png` and `opengraph-image`.

## Sections (top to bottom)

### 1. Header (fixed)
Logo on the left. Nav links on the right: Menu `#menu`, How to order `#how`, Visit `#visit`. Then an "Order now" pill (accent, white, 15px/800, uppercase, letter-spacing 0.14em, padding 12×24) linking to `tel:+923003646405`.
At first it is 96px tall with a transparent background. After 8px of scroll it shrinks to 68px with a solid black background and the shadow, over a 450ms transition.
**Mobile (<768px):** hide the text nav links and keep logo + "Order now". Optionally add a WhatsApp icon button (44×44 minimum).

### 2. Hero (scroll-to-expand)
The section is 220vh tall with a sticky 100vh stage on a black background. At the top-left: logo coin + "Fry It", then H1 "Hot, fast,<br>handed over.", then a row with the pill "Takeaway & Delivery" and the line "Burgers · Wraps · Fries · Pasta · Wings" (17px/700, uppercase).
The hero photo starts as an inset rounded card below the text: `clip-path: inset(top 56px 40px 56px round 36px)`. As the user scrolls through the section it expands to full-bleed (inset 0, radius 0), using easeInOutQuad on scroll progress. The text fades out and moves up 90px.
**Load intro, in sequence:** coin scales 0.6→1 (80ms), outer flame rises in (320ms), wordmark slides in (480ms), **inner flame last** (620ms), then H1 (700ms) and the sub row (820ms). Each step is a 500–550ms fade + transform.
Use `next/image` with `priority` and `fill` + `object-fit: cover`. Animate `clip-path` on the wrapper, not the image.

### 3. Stats (count-up)
White background, three columns that wrap (auto-fit, min 220px): **6** Menu categories, **17** Items to choose from, **Rs 160** Starting price. Compute these from `menu`. The numbers count up from 0 over 900ms (ease-out cubic) when 40% visible. Run once.

### 4. Menu `#menu`
Eyebrow "The menu", H2 "Pick a category", sub "Every item and price, ready to order on Call or WhatsApp."
Grid: `repeat(auto-fill, minmax(min(100%, 320px), 1fr))` with a 20px gap. This gives one column on phones.
**Card:** 3px black border, radius 24px, white background, overflow hidden.
- Photo at 16:9, full card width.
- Body (padding 20/20/22): a row with the category name (Caprasimo 30px) and the item count on the right (13px/800, uppercase, accent-700).
- Item list, **always visible**: rows with min-height 48px and a 2px neutral-200 top border. Item name (18px/700) on the left, price pill on the right (accent background, white, 15px/800, padding 5×12, e.g. "Rs 490").
- **No hover-only content.** On desktop pointer devices only (`@media (hover:hover)`), hover zooms the photo to 1.06 and rounds the card's top-right radius to 96px (550ms).
- Scroll reveal: cards fade + rise 28px, staggered 90ms each, the first time the grid enters the viewport.
- Optional, nice to have: make each item row a link to WhatsApp with a prefilled message (see the Order links section).

### 5. How to order `#how` (sticky progress)
The section is 280vh with a sticky 100vh stage on black. Eyebrow "How to order", H2 "Three steps to your food". Three columns, each with a numbered circle (72px, 3px accent border) and a title (Caprasimo `clamp(24px,2.6vw,34px)`):
1. **Call or WhatsApp**: "0300 - 36 46 405 / 0311 - 11 46 405"
2. **We fry it**: "Cooked to order in our kitchen."
3. **Pick up or delivery**: "Collect from 204-C Main Market, Satellite Town, or we bring it to you."

A 4px track (white at 22%) runs between the circle centers. A terracotta line `scaleX(progress)` draws across it with scroll. Each step goes from 45% to 100% opacity and its circle fills with accent once the line reaches it.
**Mobile:** use the same layout but vertical. Steps stack, the line runs down the left through the circles, and the sticky height drops to ~200vh. The three columns don't fit at 375px.

### 6. Order band (scroll-to-expand #2)
220vh with a sticky stage. A photo starts inset (`12vh 8vw`, radius 40px) and expands to full-bleed on scroll, with a black gradient overlay from the bottom. After ~55% progress the text fades in: the pill "Takeaway & Delivery", H2 "Order on Call or WhatsApp", and the two phone numbers as large `tel:` links (`clamp(28px,3.4vw,46px)`/700).

### 7. Footer `#visit`
Black background. Three wrapping columns: (a) logo + "Burgers · Wraps · Fries / Pasta · Wings". (b) a map-pin icon in an accent-600 circle, the label "Visit", and "204-C Main Market / Satellite Town, Gujranwala". (c) a phone icon, the label "Order on Call or WhatsApp", and both numbers as links. Bottom line: "© 2026 Fry It · Takeaway & Delivery". Add an embedded Google Map (lazy-loaded, after user interaction or once in view) and a "Get directions" link.

## Order links
- Call: `tel:+923003646405`, `tel:+923111146405`
- WhatsApp: `https://wa.me/923003646405?text=` + URL-encoded `Hi Fry It, I'd like to order: …`
- Track clicks on all of them as conversions (GA4 `generate_lead`, or Vercel Analytics custom events).
- **Mobile:** add a sticky bottom bar under 768px with two equal buttons, **Call** and **WhatsApp** (min 52px tall, safe-area inset padding). Hide it while the order band is on screen.

## Reduced motion
With `prefers-reduced-motion: reduce`: no intro animation and no count-up (show final numbers). The hero and band render at their final full-bleed state with height 100vh, and the steps line is fully drawn without the sticky section. Content must be fully readable with JS disabled. Render all text server-side.

## Accessibility
- WCAG 2.2 AA contrast. All text on photos sits on the black gradient.
- One `<h1>`, then logical `<h2>`s. Use landmarks (`header`, `main`, `nav`, `footer`).
- Write descriptive `alt` for every food photo, e.g. "Crispy zinger chicken burger with fries".
- Focus-visible rings in accent-300. Tap targets ≥ 44px. Add a skip link to `#menu`.
- `lang="en"`. Add an Urdu version later as `/ur` with `hreflang` if the client wants it.

---

## SEO (modern, 2025+)
Use the Next.js Metadata API. Don't hand-write `<head>` tags.

**`app/layout.tsx` metadata**
- `metadataBase: new URL('https://<domain>')`
- `title`: `{ default: 'Fry It: Burgers, Wraps, Fries & Wings | Takeaway & Delivery in Satellite Town, Gujranwala', template: '%s | Fry It' }`
- `description` (~155 chars): "Fry It serves zinger & smash burgers, wraps, fries, pasta and wings in Satellite Town, Gujranwala. Takeaway & delivery. Order on call or WhatsApp."
- `keywords` are optional (low value). `alternates.canonical: '/'`.
- `openGraph`: type `website`, locale `en_PK`, siteName, title, description, 1200×630 image. Generate it with `app/opengraph-image.tsx` (logo + headline on black).
- `twitter`: `summary_large_image`.
- `robots`: index, follow, `max-image-preview: large`.
- `icons`, `manifest` (`app/manifest.ts`: name, short_name, theme_color `#000000`, background_color `#000000`, icons).
- `viewport` export: `themeColor: '#000000'`, `width: device-width`, `initialScale: 1`.
- `other`: `geo.region: PK-PB`, `geo.placename: Gujranwala`, plus `geo.position` and `ICBM` once coordinates are confirmed.

**Files**
- `app/sitemap.ts` (single URL + lastModified; add menu sub-pages if they're created).
- `app/robots.ts`: allow all, link the sitemap. **Explicitly allow AI crawlers** (see AIO).
- Semantic HTML: the menu as `<section>` → `<article>` per category → `<ul>` of items, each with the name and `<data value="490">Rs 490</data>`.

**Structured data (JSON-LD)**, rendered in a `<script type="application/ld+json">` from `menu` and `business`:
- `Restaurant` (or `FastFoodRestaurant`) with `name`, `url`, `logo`, `image`, `telephone` (both numbers), `address` (PostalAddress), `geo`, `servesCuisine`, `priceRange: "Rs 160 – Rs 590"`, `currenciesAccepted: "PKR"`, `paymentAccepted`, `openingHoursSpecification` (from the client), `hasMenu` → `#menu`, `areaServed` (Gujranwala / delivery areas), `sameAs` (social + Google Business Profile), and `potentialAction`: `OrderAction` with `deliveryMethod` `OnSitePickup` + `DeliveryModeOwnFleet`, target `tel:`/`wa.me`.
- `Menu` → `hasMenuSection` (one per category) → `hasMenuItem` with `name`, `offers: { price, priceCurrency: 'PKR' }`.
- `WebSite` and `Organization` with logo.
- `FAQPage` matching a visible FAQ section. **Add a short FAQ section above the footer** (ask the client to confirm answers): Do you deliver? Which areas? What are your hours? How do I order? Is there a minimum order? Where are you located?
- `BreadcrumbList` if sub-pages are added.
- Validate with Google Rich Results Test and the Schema.org validator.

**Local SEO**
- Keep the business name, address and phone **exactly** identical on the site, Google Business Profile, Facebook, Instagram and food apps.
- Put "Satellite Town, Gujranwala" naturally in the H1 area or the first paragraph, the footer and the image alts.
- Optional: one sub-page per category (`/menu/burgers`) with its own metadata, if the client wants more ranking surface.

**Performance**: Core Web Vitals are a ranking factor. The hero image is the LCP element, so use `priority`, `sizes="100vw"` and serve it ≤ 200KB. Avoid layout shift by using `aspect-ratio` on every image wrapper. Lazy-load the map. Keep the JS for scroll effects small and run it in client islands.

## AIO (AI search / answer-engine optimization)
Make the site easy for ChatGPT, Perplexity, Google AI Overviews, Gemini and Claude to read, quote and recommend.
1. **`/public/llms.txt`**, generated at build from `business` + `menu`. Markdown with: one-line summary, address, phones, WhatsApp, service type (takeaway & delivery), hours, delivery areas, and the full menu with PKR prices. Optionally add `/llms-full.txt` with the FAQ.
2. **`robots.ts` allows AI crawlers** by user-agent: `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Google-Extended`, `Applebot-Extended`, `Bingbot`. Unless the client objects, a small local business benefits from being cited.
3. **Answer-first copy.** Every section should open with a plain factual sentence an AI can lift as-is, e.g. "Fry It is a takeaway and delivery restaurant at 204-C Main Market, Satellite Town, Gujranwala, serving burgers, wraps, fries, pasta and wings from Rs 160." Add it as a visually modest intro line under the hero or in the footer.
4. **Visible FAQ in question/answer form** (matching the `FAQPage` JSON-LD). AI engines quote Q&A blocks heavily.
5. **Complete, consistent entity data**: JSON-LD `Restaurant` + `Menu` with real prices, `sameAs` links, identical address and phone everywhere. This is what lets AI engines identify the business with confidence.
6. **Server-rendered text only.** No menu content locked inside images, canvas or client-only JS. Prices must be in the HTML.
7. **Freshness**: show "Menu updated <month year>" near the menu, and set `dateModified` in JSON-LD when prices change.
8. **Machine-readable menu endpoint**: `app/menu.json/route.ts` returns the menu as JSON (static). Link it from `llms.txt`.
9. Optional: an `ai.txt` / `<meta name="robots" content="max-snippet:-1">` to permit full snippets.

## Assets
- `design/images/hero.jpg`: burger + fries on a dark background (Unsplash, Benoît Deschasaux). Used for the hero and the Beef Burgers card.
- `design/images/band.jpg`: fries in a takeaway box (Unsplash, Josh Duke), 2000px, for the order band.
- `design/images/chicken.jpg` (Manuel Pappacena), `wraps.jpg` (Alexander Mils), `fries.jpg` (Josh Duke), `pasta.jpg` (Pixzolo), `wings.jpg` (Scott Eckersley). All are 600px card images under the Unsplash License.
- **All of these are placeholders.** Replace them with Fry It's own photography before launch. Hero at 2400px or more, cards at 1200px or more, consistent dark-background styling.
- Icons: map pin and phone (Lucide-style, stroke 2.75, white). Use `lucide-react`.

## Files
- `design/Fry It Website.dc.html`: the full hi-fi reference with all motion (open in a browser).
- `design/support.js`, `design/image-slot.js`, `design/_ds/…/styles.css`: only needed to view the reference. **Don't port them.**
- `design/images/*`: placeholder photos.

## Suggested project structure
```
app/
  layout.tsx            fonts, metadata, viewport, JSON-LD (Restaurant, WebSite)
  page.tsx              composes sections, JSON-LD (Menu, FAQPage)
  opengraph-image.tsx   sitemap.ts   robots.ts   manifest.ts
  menu.json/route.ts
components/
  Header.tsx  Hero.tsx  Stats.tsx  MenuGrid.tsx  MenuCard.tsx
  HowToOrder.tsx  OrderBand.tsx  Faq.tsx  Footer.tsx  MobileOrderBar.tsx  Logo.tsx
  motion/ScrollExpand.tsx  motion/CountUp.tsx  motion/Reveal.tsx
data/  business.ts  menu.ts  faq.ts
lib/   jsonld.ts  whatsapp.ts
scripts/ build-llms-txt.ts   (or generate /llms.txt via a route handler)
```

## Acceptance checklist
- [ ] Matches the reference at 375, 768, 1280 and 1440px widths.
- [ ] All menu prices are visible without hover or tap on mobile.
- [ ] The sticky Call/WhatsApp bar works on iOS Safari and Android Chrome.
- [ ] Reduced-motion mode is fully static and readable.
- [ ] Lighthouse mobile ≥ 95 on all four categories.
- [ ] Rich Results Test passes for Restaurant, Menu and FAQ.
- [ ] `/llms.txt`, `/robots.txt`, `/sitemap.xml` and `/menu.json` are live and correct.
- [ ] Client has confirmed hours, delivery areas, coordinates and social links.
