import { business, fullAddress } from '@/data/business';
import { menuStats } from '@/data/menu';
import { CountUp } from './motion/CountUp';

const stats = [
  { value: menuStats.categories, label: 'Menu categories' },
  { value: menuStats.items, label: 'Items to choose from' },
  { value: menuStats.minPrice, label: 'Starting price', unit: 'Rs ' },
];

export function Stats() {
  return (
    <section className="stats" aria-label="Fry It at a glance">
      <p className="stats-lead">
        {business.name} is a takeaway and delivery restaurant at {fullAddress}, serving burgers, wraps, fries, pasta and
        wings from Rs {menuStats.minPrice}.
      </p>
      <CountUp className="stats-grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-value">
              {s.unit && <span className="stat-unit">{s.unit}</span>}
              <span data-count={s.value}>{s.value}</span>
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </CountUp>
    </section>
  );
}
