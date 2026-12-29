import { business, closingTime, fullAddress, mcpUrl, openingRows } from './business';
import { formatPrice, menu, menuUpdated } from './menu';
import { item, price } from './menuPages';

/**
 * Guides under /guides/: one page per question people search for that the menu pages don't answer.
 * Prices, totals and hours are calculated from `menu` and `business`, so they can't go stale.
 * Only state facts that are in the data files or general food knowledge. See SEO.md before adding one.
 */
export type GuideTable = { caption: string; head: string[]; rows: string[][] };
export type GuideSection = {
  id: string;
  h2: string;
  paras?: string[];
  table?: GuideTable;
  list?: string[];
  /** Numbered steps. */
  steps?: string[];
  /** Text to copy, such as an address or a command. Shown first. */
  code?: string;
};
export type Guide = {
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  title: string;
  h1: string;
  description: string;
  /** Opening answer: answers the search in the first two sentences. */
  intro: string;
  /** Menu item whose photo leads the guide. */
  photo: string;
  published: string;
  updated: string;
  sections: GuideSection[];
  qa: { q: string; a: string }[];
  /** Slugs of the /menu/ pages to send readers to. */
  menuPages: string[];
};

const place = `${business.address.area}, ${business.address.city}`;
const [phone] = business.phonesDisplay;
const delivery = `${business.deliveryAreas ? `We deliver to ${business.deliveryAreas.join(', ')}. ` : ''}Send your address on WhatsApp (${phone}) and we'll confirm.`;

type Line = [qty: number, name: string];
const total = (lines: Line[]) => lines.reduce((sum, [qty, name]) => sum + qty * item(name).price, 0);
const orderText = (lines: Line[]) => lines.map(([qty, name]) => `${qty} × ${name}`).join(', ');

// --- Under Rs 500 ---
const BUDGET = 500;
const budgetItems = menu
  .flatMap((c) => c.items.map((i) => ({ ...i, category: c.name })))
  .filter((i) => i.price < BUDGET)
  .sort((a, b) => a.price - b.price);
const cheapest = budgetItems[0];
const withFries = menu
  .filter((c) => c.slug.endsWith('burgers'))
  .flatMap((c) => c.items)
  .map((i) => ({ name: i.name, total: total([[1, i.name], [1, 'Plain / Masala Fries']]) }))
  .sort((a, b) => a.total - b.total);
const budgetPair: Line[] = [
  [2, 'Crispy Chicken Patty'],
  [1, 'Plain / Masala Fries'],
];

// --- Group orders ---
const groups: { people: number; lines: Line[] }[] = [
  {
    people: 2,
    lines: [
      [2, 'FryIt Special Zinger'],
      [1, 'Crunchy Loaded'],
    ],
  },
  {
    people: 4,
    lines: [
      [2, 'FryIt Special Zinger'],
      [2, 'FryIt Power Smash'],
      [2, 'Plain / Masala Fries'],
      [1, 'Crispy Wings · 12 pc'],
    ],
  },
  {
    people: 8,
    lines: [
      [4, 'FryIt Special Zinger'],
      [2, 'FryIt Power Smash'],
      [2, 'Grill Wrap'],
      [4, 'Plain / Masala Fries'],
      [1, 'Crispy Wings · 12 pc'],
      [1, 'Chicken Nuggets · 12 pc'],
    ],
  },
];
const perPerson = (g: (typeof groups)[number]) => formatPrice(Math.round(total(g.lines) / g.people));

// --- AI assistants ---
const aiOrder: Line[] = [
  [2, 'FryIt Special Zinger'],
  [1, 'Curly Fries'],
];

export const guides: Guide[] = [
  {
    slug: 'late-night-food-gujranwala',
    name: 'Late-night food',
    title: `Late Night Food in Gujranwala, Open Till ${closingTime} | Fry It`,
    h1: 'Late-night food in Gujranwala',
    description: `Fry It in ${place} is open until ${closingTime} every night. See the hours, what to order late and how to get it by takeaway or delivery.`,
    intro: `Fry It is open until ${closingTime} every night at ${fullAddress}. You can collect burgers, wraps, fries, pasta and wings, or ask for delivery. Call or WhatsApp ${phone} to order.`,
    photo: 'FryIt Special Zinger',
    published: '2026-12-29',
    updated: '2026-12-29',
    sections: [
      {
        id: 'hours',
        h2: 'Opening hours',
        table: { caption: 'Fry It opening hours', head: ['Day', 'Opens', 'Closes'], rows: openingRows },
        paras: [
          `Closing time falls after midnight, so Saturday's hours run until ${closingTime} on Sunday morning. Hours can change on Eid and in Ramadan, so call first on those days.`,
        ],
      },
      {
        id: 'what-to-order',
        h2: 'What to order late at night',
        list: [
          `A small snack: Plain / Masala Fries (${price('Plain / Masala Fries')}) or 6 Chicken Nuggets (${price('Chicken Nuggets · 6 pc')}).`,
          `A full meal in one hand: the FryIt Special Zinger (${price('FryIt Special Zinger')}) or the Grill Wrap (${price('Grill Wrap')}).`,
          `Something warm with a fork: Penne Pasta with chicken (${price('Penne Pasta')}).`,
          `To share while a match is on: 12 Crispy Wings (${price('Crispy Wings · 12 pc')}).`,
        ],
      },
      {
        id: 'how-to-order',
        h2: 'Getting a late order right',
        list: [
          `Near closing time, call ${phone} instead of messaging. You'll know straight away whether the kitchen can still take it.`,
          'For delivery, send your WhatsApp location pin with the house number. Streets are harder to find in the dark.',
          'Keep your phone off silent until the food arrives.',
        ],
      },
    ],
    qa: [
      { q: 'What time does Fry It close?', a: `Fry It closes at ${closingTime} every night of the week.` },
      { q: 'Does Fry It deliver late at night?', a: `Fry It offers takeaway and delivery. ${delivery}` },
    ],
    menuPages: ['burgers', 'wraps', 'wings'],
  },
  {
    slug: 'fast-food-under-500-gujranwala',
    name: `Under Rs ${BUDGET}`,
    title: `Fast Food Under Rs ${BUDGET} in Gujranwala | Fry It`,
    h1: `Fast food under Rs ${BUDGET} in Gujranwala`,
    description: `${budgetItems.length} things to eat for less than Rs ${BUDGET} at Fry It, ${place}, from ${formatPrice(cheapest.price)}. Burgers, fries, wings and nuggets with current prices.`,
    intro: `Fry It in ${place} has ${budgetItems.length} items under Rs ${BUDGET}. The cheapest is ${cheapest.name} at ${formatPrice(cheapest.price)}, and burgers start at ${price('Crispy Chicken Patty')}.`,
    photo: 'Crispy Chicken Patty',
    published: '2026-12-29',
    updated: '2026-12-29',
    sections: [
      {
        id: 'under-500',
        h2: `Everything under Rs ${BUDGET}`,
        table: {
          caption: `Fry It items under Rs ${BUDGET}, cheapest first`,
          head: ['Item', 'Category', 'Price'],
          rows: budgetItems.map((i) => [i.name, i.category, formatPrice(i.price)]),
        },
      },
      {
        id: 'burger-and-fries',
        h2: 'What a burger with fries costs',
        paras: ['Each total is one burger plus one Plain / Masala Fries at menu prices.'],
        table: {
          caption: 'Burger and fries totals',
          head: ['Burger', 'With fries'],
          rows: withFries.map((m) => [m.name, formatPrice(m.total)]),
        },
      },
      {
        id: 'spend-less',
        h2: 'Ways to spend less',
        list: [
          `Share the fries. Two Crispy Chicken Patty burgers and one fries come to ${formatPrice(total(budgetPair))} for two people.`,
          `Buy wings by the dozen. 12 pieces cost ${price('Crispy Wings · 12 pc')}, and two boxes of 6 cost ${formatPrice(total([[2, 'Crispy Wings · 6 pc']]))}.`,
          'Collect your order if you live nearby, and ask about the delivery charge before you confirm.',
        ],
      },
    ],
    qa: [
      {
        q: `Can I get a burger under Rs ${BUDGET} in Gujranwala?`,
        a: `Yes. Fry It sells ${budgetItems
          .filter((i) => i.category.endsWith('Burgers'))
          .map((i) => `the ${i.name} at ${formatPrice(i.price)}`)
          .join(', ')
          .replace(/, ([^,]*)$/, ' and $1')}.`,
      },
      {
        q: 'What is the cheapest thing on the Fry It menu?',
        a: `${cheapest.name}, at ${formatPrice(cheapest.price)}.`,
      },
    ],
    menuPages: ['burgers', 'fries', 'wings'],
  },
  {
    slug: 'zinger-vs-smash-burger',
    name: 'Zinger vs smash burger',
    title: 'Zinger vs Smash vs Grilled Burger: Which to Order | Fry It',
    h1: 'Zinger, smash or grilled: which burger to order',
    description:
      'A zinger is crispy fried chicken, a smash burger is thin seared beef, and a grilled burger has no fried coating. How they compare, with prices.',
    intro:
      'A zinger is a chicken fillet in a crispy fried coating. A smash burger is beef pressed thin on a hot surface so the edges brown. A grilled chicken burger skips the fried coating. Pick the zinger for crunch, the smash for beef flavour and the grilled one for something less oily.',
    photo: 'FryIt Power Smash',
    published: '2026-12-29',
    updated: '2026-12-29',
    sections: [
      {
        id: 'compare',
        h2: 'Side by side',
        table: {
          caption: 'Burger styles compared, with Fry It prices',
          head: ['Style', 'Meat', 'Texture', 'At Fry It'],
          rows: [
            ['Zinger', 'Chicken fillet', 'Crunchy outside', `FryIt Special Zinger, ${price('FryIt Special Zinger')}`],
            ['Smash', 'Thin beef patties', 'Browned, crisp edges', `FryIt Power Smash, ${price('FryIt Power Smash')}`],
            ['Thick patty', 'Beef', 'Softer, more bite', `Patty Burger, ${price('Patty Burger')}`],
            ['Grilled', 'Chicken', 'Smoky, no coating', `Charcoal Grilled, ${price('Charcoal Grilled')}`],
          ],
        },
      },
      {
        id: 'smash',
        h2: 'Why smash burgers are pressed thin',
        paras: [
          'Pressing the beef flat puts more of it in contact with the heat. More contact means more browning, and browning is where most of the flavour comes from. It also cooks fast.',
          'A thick patty browns less for its size but stays softer in the middle. If you like a mouthful of beef more than crisp edges, choose the thick one.',
        ],
      },
      {
        id: 'delivery',
        h2: 'Which one travels best',
        paras: [
          'Fried coating softens when steam is trapped around it. If a zinger is coming to you by delivery, open the box as soon as it arrives. Grilled and smash burgers have no fried coating to go soft, so they hold up better on a longer ride.',
        ],
      },
    ],
    qa: [
      {
        q: 'Is a zinger burger chicken or beef?',
        a: 'Chicken. A zinger is a chicken fillet with a crispy fried coating, usually served with lettuce and mayo.',
      },
      {
        q: 'Where can I get a smash burger in Gujranwala?',
        a: `Fry It at ${fullAddress} makes the FryIt Power Smash, a double smashed patty with cheese, for ${price('FryIt Power Smash')}.`,
      },
    ],
    menuPages: ['burgers'],
  },
  {
    slug: 'group-food-order-gujranwala',
    name: 'Ordering for a group',
    title: 'Fast Food for a Group in Gujranwala: Sample Orders | Fry It',
    h1: 'Ordering fast food for a group in Gujranwala',
    description: `Sample orders for 2, 4 and 8 people from Fry It in ${place}, with the total and cost per person worked out at current menu prices.`,
    intro: `Food for four from Fry It comes to about ${perPerson(groups[1])} each, with a burger per person, fries and wings to share. Below are sample orders for 2, 4 and 8 people at current menu prices.`,
    photo: 'Crispy Wings · 12 pc',
    published: '2026-12-29',
    updated: '2026-12-29',
    sections: [
      {
        id: 'sample-orders',
        h2: 'Sample orders and what they cost',
        table: {
          caption: 'Sample group orders at Fry It menu prices',
          head: ['People', 'Order', 'Total', 'Each'],
          rows: groups.map((g) => [String(g.people), orderText(g.lines), formatPrice(total(g.lines)), perPerson(g)]),
        },
        paras: ['These are food prices only. Ask about the delivery charge for your address when you order.'],
      },
      {
        id: 'how-much',
        h2: 'How much food to order',
        list: [
          'One burger or wrap per person.',
          'One fries between two people, or one each if there are no wings.',
          'Two or three wings or nuggets per person as a side.',
        ],
      },
      {
        id: 'one-message',
        h2: 'Send it as one order',
        list: [
          'Add everything to the cart on the menu page. It goes to WhatsApp as a single list with the total.',
          'Use the order note for anything the kitchen should know, such as no onion.',
          `For a big order, call ${phone} ahead and give the time you want it.`,
        ],
      },
    ],
    qa: [
      {
        q: 'How much is fast food for 4 people at Fry It?',
        a: `About ${formatPrice(total(groups[1].lines))} for ${orderText(groups[1].lines)}.`,
      },
      { q: 'Can Fry It deliver a group order?', a: `Fry It offers takeaway and delivery. ${delivery}` },
    ],
    menuPages: ['burgers', 'wraps', 'wings', 'fries'],
  },
  {
    slug: 'order-with-chatgpt-or-claude',
    name: 'Order with ChatGPT or Claude',
    title: 'Order Fry It with ChatGPT or Claude: Free AI Plugin | Fry It',
    h1: 'Order Fry It with ChatGPT or Claude',
    description: `Connect the free Fry It plugin to ChatGPT or Claude, ask for food in your own words and get a WhatsApp order with the total worked out.`,
    intro:
      'Fry It has a free plugin for AI assistants. Connect it once, then say what you want. Your assistant reads our menu, adds up the total and gives you a WhatsApp link with the order typed out.',
    photo: 'Monster Fillet',
    published: '2026-12-30',
    updated: '2026-12-30',
    sections: [
      {
        id: 'address',
        h2: 'The plugin address',
        code: mcpUrl,
        paras: [
          'This is an MCP server, the standard way to connect AI assistants to other services. Paste the address into any app that supports MCP. It needs no account, password or key.',
        ],
      },
      {
        id: 'chatgpt',
        h2: 'Connect ChatGPT',
        steps: [
          'Open ChatGPT in a web browser and go to Plugins.',
          'Press the plus button and choose Add custom MCP server.',
          'Name it Fry It and paste the plugin address under Connection.',
          'Choose No authentication, accept the notice and create it.',
          'Start a new chat, select Fry It and ask for your food.',
        ],
        paras: ['Not every ChatGPT plan can add a custom server, and menu names can change. On a work account, an admin may need to add it.'],
      },
      {
        id: 'claude',
        h2: 'Connect Claude',
        steps: [
          "Open Claude's settings and go to Connectors.",
          'Choose Add custom connector.',
          'Name it Fry It, paste the plugin address and add it.',
          'Start a new chat and ask for your food.',
        ],
      },
      {
        id: 'claude-code',
        h2: 'Connect Claude Code',
        code: `claude mcp add --transport http --scope user fry-it ${mcpUrl}`,
        paras: ['Run this in a terminal, then start a new session.'],
      },
      {
        id: 'what-to-ask',
        h2: 'What to ask',
        list: [
          `“Get me 2 zingers and curly fries from Fry It.” That comes to ${formatPrice(total(aiOrder))} at current menu prices.`,
          `“What can I get from Fry It for under ${formatPrice(BUDGET)}?”`,
          '“Is Fry It open at midnight, and does it deliver?”',
        ],
      },
      {
        id: 'your-order',
        h2: 'You always send the order yourself',
        list: [
          'The plugin can read the menu and shop details and prepare a WhatsApp link. It cannot place an order or take a payment.',
          'Nothing is ordered until you open the link and press send. We then confirm on WhatsApp.',
          'The plugin does not save your order or address. Your AI app has its own privacy settings.',
          'Check the items and total before you send, because AI assistants can make mistakes.',
        ],
      },
    ],
    qa: [
      { q: 'Is the Fry It plugin free?', a: 'Yes. The plugin is free and needs no account with us. You only pay for your food.' },
      { q: 'Can ChatGPT or Claude order the food for me?', a: 'It prepares the order, and you send it. Open the WhatsApp link, check it and press send.' },
      { q: 'Does Fry It deliver?', a: `Fry It offers takeaway and delivery. ${delivery}` },
    ],
    menuPages: ['burgers', 'fries'],
  },
];

export const guidePath = (guide: Guide) => `/guides/${guide.slug}/`;

/** Prices on guides come from the menu, so a menu change also updates the guide. */
export const guideModified = (guide: Guide) => (guide.updated > menuUpdated ? guide.updated : menuUpdated);

/** Guides that link to a given /menu/ page. */
export const guidesForMenuPage = (slug: string) => guides.filter((g) => g.menuPages.includes(slug));
