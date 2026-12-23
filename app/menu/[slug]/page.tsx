import { notFound } from 'next/navigation';
import { MenuPageShell } from '@/components/MenuPageShell';
import { menuPagePath, menuPages } from '@/data/menuPages';
import { menuPageJsonLd, toJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const getPage = async ({ params }: Props) => {
  const { slug } = await params;
  return menuPages.find((p) => p.slug === slug) ?? notFound();
};

export const generateStaticParams = () => menuPages.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props) {
  const page = await getPage(props);
  return pageMetadata({ title: page.title, description: page.description, path: menuPagePath(page) });
}

export default async function MenuCategoryPage(props: Props) {
  const page = await getPage(props);
  return (
    <>
      <MenuPageShell h1={page.h1} intro={page.intro} categories={page.categories} current={page}>
        <section aria-labelledby="qa-title">
          <h2 id="qa-title" className="mp-title">
            Common questions
          </h2>
          <div className="faq-list">
            {page.qa.map((f) => (
              <div key={f.q} className="faq-item">
                <h3 className="faq-q">{f.q}</h3>
                <p className="faq-a">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </MenuPageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(menuPageJsonLd(page)) }} />
    </>
  );
}
