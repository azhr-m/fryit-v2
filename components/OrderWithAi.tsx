import { ArrowRight } from 'lucide-react';
import { guidePath, guides } from '@/data/guides';
import { formatPrice } from '@/data/menu';
import { item } from '@/data/menuPages';
import { AiChat, type AiExample } from './AiChat';
import { Reveal } from './motion/Reveal';

const guide = guides.find((g) => g.slug === 'order-with-chatgpt-or-claude');
if (!guide) throw new Error('OrderWithAi: guide missing');
const href = guidePath(guide);

/** Prices and photos come from the menu, so the examples match what the plugin would answer. */
const example = (label: string, ask: string, order: [qty: number, name: string][]): AiExample => {
  const lines = order.map(([qty, name]) => {
    const { price, image } = item(name);
    if (!image) throw new Error(`OrderWithAi: "${name}" has no photo`);
    return { qty, name, image, total: qty * price };
  });
  return {
    label,
    ask,
    lines: lines.map((l) => ({ ...l, total: formatPrice(l.total) })),
    total: formatPrice(lines.reduce((sum, l) => sum + l.total, 0)),
  };
};

const examples = [
  example('Zingers', 'Get me 2 zingers and fries from Fry It', [
    [2, 'FryIt Special Zinger'],
    [1, 'Plain / Masala Fries'],
  ]),
  example('Dinner for two', 'Smash burgers for two, with wings to share', [
    [2, 'FryIt Power Smash'],
    [1, 'Crispy Wings · 12 pc'],
  ]),
  example('No burgers', 'Two wraps and some nuggets, please', [
    [2, 'Grill Wrap'],
    [1, 'Chicken Nuggets · 6 pc'],
  ]),
];

/** Short pitch for the AI plugin (public/mcp.php) with a playable example chat; the guide has the set-up steps. */
export function OrderWithAi() {
  return (
    <section id="order-with-ai" className="ai" aria-labelledby="ai-title">
      <div className="ai-inner">
        <Reveal className="ai-text">
          <div className="eyebrow eyebrow--dark">ChatGPT and Claude</div>
          <h2 id="ai-title" className="ai-title">
            Order <em>with AI</em>
          </h2>
          <p className="ai-lead">
            Connect our free plugin and ask for food in your own words. Your assistant checks the menu, adds up the
            total and writes the WhatsApp message. You press send.
          </p>
          <a className="hero-btn hero-btn-primary ai-btn" href={href}>
            See how to connect
            <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="ai-demo" threshold={0.45}>
          <AiChat examples={examples} />
        </Reveal>
      </div>
    </section>
  );
}
