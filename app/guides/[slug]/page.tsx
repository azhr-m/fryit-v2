import Image from 'next/image';
import { notFound } from 'next/navigation';
import { GuideLinks } from '@/components/GuideLinks';
import { GuideShell } from '@/components/GuideShell';
import { guideModified, guidePath, guides } from '@/data/guides';
import { item, menuPagePath, menuPages } from '@/data/menuPages';
import { guideJsonLd, toJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const getGuide = async ({ params }: Props) => {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
};

export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props) {
  const guide = await getGuide(props);
  return pageMetadata({ title: guide.title, description: guide.description, path: guidePath(guide) });
}

/** Keeps "Rs 440" on one line in narrow table columns. */
const cellText = (text: string) => text.replace(/Rs (?=\d)/g, 'Rs\u00a0');

const dateLabel = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export default async function GuidePage(props: Props) {
  const guide = await getGuide(props);
  const modified = guideModified(guide);
  const photo = item(guide.photo);
  return (
    <>
      <GuideShell h1={guide.h1} intro={guide.intro} current={guide.name}>
        <article className="guide">
          <p className="menu-updated">
            By Fry It · Updated <time dateTime={modified}>{dateLabel(modified)}</time> · Prices in PKR
          </p>
          {photo.image && (
            <figure className="guide-photo">
              <Image src={photo.image} alt={`${photo.name} from Fry It`} sizes="(max-width: 767px) 90vw, 420px" />
              <figcaption>{photo.name}</figcaption>
            </figure>
          )}
          {guide.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id} className="mp-title">
                {s.h2}
              </h2>
              {s.table && (
                <div className="guide-table" tabIndex={0} role="region" aria-label={s.table.caption}>
                  <table>
                    <caption className="sr-only">{s.table.caption}</caption>
                    <thead>
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th key={i} scope="row">
                                {cellText(cell)}
                              </th>
                            ) : (
                              <td key={i}>{cellText(cell)}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.code && (
                <pre className="guide-code">
                  <code>{s.code}</code>
                </pre>
              )}
              {s.steps && (
                <ol className="guide-steps">
                  {s.steps.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ol>
              )}
              {s.list && (
                <ul className="guide-bullets">
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
              {s.paras?.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </article>

        <section aria-labelledby="qa-title">
          <h2 id="qa-title" className="mp-title">
            Common questions
          </h2>
          <div className="faq-list">
            {guide.qa.map((f) => (
              <div key={f.q} className="faq-item">
                <h3 className="faq-q">{f.q}</h3>
                <p className="faq-a">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <nav className="mp-more" aria-labelledby="menu-links-title">
          <h2 id="menu-links-title" className="mp-title">
            See the menu
          </h2>
          <ul>
            {menuPages
              .filter((p) => guide.menuPages.includes(p.slug))
              .map((p) => (
                <li key={p.slug}>
                  <a href={menuPagePath(p)}>{p.name}</a>
                </li>
              ))}
            <li>
              <a href="/menu/">Full menu and prices</a>
            </li>
          </ul>
        </nav>
        <GuideLinks title="More guides" guides={guides.filter((g) => g !== guide)} />
      </GuideShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(guideJsonLd(guide)) }} />
    </>
  );
}
