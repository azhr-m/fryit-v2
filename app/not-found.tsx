import type { Metadata } from 'next';
import { GuideShell } from '@/components/GuideShell';
import { menuPagePath, menuPages } from '@/data/menuPages';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | Fry It' },
  description: 'This page does not exist. See the Fry It menu or order on call or WhatsApp.',
  alternates: { canonical: null },
  robots: { index: false, googleBot: { index: false } },
};

/** Exported as 404.html, which .htaccess serves for missing URLs. */
export default function NotFound() {
  return (
    <GuideShell h1="That page isn't here" intro="The link may be old. The menu is below, or you can order right away.">
      <nav className="mp-more" aria-label="Menu pages">
        <ul>
          <li>
            <a href="/menu/">Full menu and prices</a>
          </li>
          {menuPages.map((p) => (
            <li key={p.slug}>
              <a href={menuPagePath(p)}>{p.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </GuideShell>
  );
}
