import { GuideShell } from '@/components/GuideShell';
import { guidePath, guides } from '@/data/guides';
import { guidesJsonLd, toJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';

const title = 'Food Guides for Gujranwala | Fry It';
const description =
  'Short guides from Fry It in Satellite Town, Gujranwala: late-night food, eating for under Rs 500, choosing a burger, group orders and ordering with AI.';

export const metadata = pageMetadata({ title, description, path: '/guides/' });

export default function GuidesIndex() {
  return (
    <>
      <GuideShell
        h1="Food guides"
        intro="What to order, what it costs and when we're open. Prices come straight from the current Fry It menu."
      >
        <ul className="guide-list">
          {guides.map((g) => (
            <li key={g.slug}>
              <h2 className="mp-title">
                <a href={guidePath(g)}>{g.h1}</a>
              </h2>
              <p className="faq-a">{g.description}</p>
            </li>
          ))}
        </ul>
      </GuideShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(guidesJsonLd({ title, description })) }}
      />
    </>
  );
}
