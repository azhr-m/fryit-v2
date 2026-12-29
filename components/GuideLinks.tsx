import { guidePath, type Guide } from '@/data/guides';

/** Pill links to guides. Renders nothing when there are none. */
export function GuideLinks({ guides, title }: { guides: Guide[]; title: string }) {
  if (!guides.length) return null;
  return (
    <nav className="mp-more" aria-labelledby="guides-title">
      <h2 id="guides-title" className="mp-title">
        {title}
      </h2>
      <ul>
        {guides.map((g) => (
          <li key={g.slug}>
            <a href={guidePath(g)}>{g.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
