# Fry It SEO plan

Google rankings can't be guaranteed. This is the work that gives a small local restaurant its best chance.

## Every release

1. `npm run package` builds the site, runs the SEO audit (`scripts/check-seo.mjs`) and makes the zip. It stops if a page has a bad title, description, canonical link, heading, structured data or a broken link.
2. Upload and extract the zip as described in the README.
3. `npm run indexnow` tells Bing and other IndexNow search engines about the pages. Google doesn't use IndexNow, so for a new page use URL Inspection > Request indexing in Search Console.

## Which page targets which search

Give each search one page. Two pages on the same search compete with each other. These targets come from the menu and from reading search results, not from measured search volumes. Replace guesses with real queries from Search Console once there is data.

| Search | Page |
|---|---|
| fry it gujranwala, fast food satellite town | `/` |
| fry it menu, fry it prices | `/menu/` |
| burgers / zinger / beef burger gujranwala | `/menu/burgers/` |
| wraps, loaded fries, pasta, wings gujranwala | `/menu/<slug>/` |
| late night food gujranwala, food open till 2am | `/guides/late-night-food-gujranwala/` |
| burger under 500, cheap fast food gujranwala | `/guides/fast-food-under-500-gujranwala/` |
| zinger vs smash burger | `/guides/zinger-vs-smash-burger/` |
| party food, group order gujranwala | `/guides/group-food-order-gujranwala/` |
| order food with chatgpt / claude (plugin set-up) | `/guides/order-with-chatgpt-or-claude/` |

## Content calendar

One useful page a month beats thirty thin ones. Add guides in `data/guides.ts`; the page, sitemap, structured data, llms.txt and links are generated from it.

| When | What | Needs first |
|---|---|---|
| January 2027 | Delivery page: areas, fee, minimum order, usual time | Fee, minimum order and usual time from the shop |
| Late January | Ramadan hours and iftar/sehri ordering. Update `openingHours` and Google at the same time | Ramadan hours, any deal |
| March | Eid hours and group orders | Eid hours |
| April | Student deals near the universities | A real deal |
| Every month | Check Search Console. Improve pages in positions 5-20 before writing new ones | Search Console access |

## Off the website

For "near me" searches this matters more than anything in the code.

- **Google Business Profile:** set the main category to Fast food restaurant, link `https://fryit.pk/menu/`, add the menu, and post new food photos every week.
- **Reviews:** ask every happy customer, for example with a QR code on the bag. Reply to all of them. Never buy reviews or offer something in return.
- **Same name, address and phone everywhere:** Google, Facebook, Instagram, TikTok, foodpanda, Bing Places and Apple Business Connect.
- **Links:** local food pages, student societies, event sponsorships and suppliers. Ask for a link to `fryit.pk` when they feature the shop.

## Don't do

- **Backlink exchanges or bought links.** Google lists excessive link exchanges as link spam.
- **Bulk AI articles.** Google calls mass-produced pages made mainly for rankings "scaled content abuse".
- **A copied page for every neighbourhood.** Those are doorway pages.
- **Review stars in our own structured data.** Google ignores self-published ratings for local businesses.

## Facts still missing

Fill these in `data/business.ts`. The site updates itself.

- `deliveryFee`, `minimumOrder`
- `geo` (right-click the shop in Google Maps to copy it)

