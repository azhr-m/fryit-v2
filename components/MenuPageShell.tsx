import { Phone } from 'lucide-react';
import { business, telHref } from '@/data/business';
import { menuUpdated, menuUpdatedLabel, type MenuCategory } from '@/data/menu';
import { guides, guidesForMenuPage } from '@/data/guides';
import { menuPagePath, menuPages } from '@/data/menuPages';
import { whatsappUrl } from '@/lib/whatsapp';
import { Cart } from './Cart';
import { DishList } from './DishList';
import { Footer } from './Footer';
import { GuideLinks } from './GuideLinks';
import { Header } from './Header';
import { LeadTracker } from './LeadTracker';
import { MobileOrderBar } from './MobileOrderBar';
import { WhatsAppIcon } from './WhatsAppIcon';

type Props = {
  h1: string;
  intro: string;
  categories: MenuCategory[];
  /** The category page being shown; omit on the full menu. */
  current?: { slug: string; name: string };
  children?: React.ReactNode;
};

/**
 * Shared layout for /menu/ and /menu/<slug>/. Internal links are plain <a>: next/link prefetches files
 * that a static export built on Windows names differently, which logs 404s in the console.
 */
export function MenuPageShell({ h1, intro, categories, current, children }: Props) {
  return (
    <>
      <a href="#items" className="skip-link">
        Skip to menu
      </a>
      <Header home={false} />
      <main>
        <section className="mp-head" aria-labelledby="page-title">
          <nav aria-label="Breadcrumb">
            <ol className="mp-crumbs">
              <li>
                <a href="/">Home</a>
              </li>
              {current && (
                <li>
                  <a href="/menu/">Menu</a>
                </li>
              )}
              <li aria-current="page">{current?.name ?? 'Menu'}</li>
            </ol>
          </nav>
          <h1 id="page-title" className="h2">
            {h1}
          </h1>
          <p className="mp-intro">{intro}</p>
          <div className="mp-ctas">
            <a
              className="hero-btn hero-btn-primary"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener"
              data-lead="whatsapp"
              data-lead-location="menu-page"
            >
              <WhatsAppIcon size={22} />
              Order on WhatsApp
            </a>
            <a className="hero-btn hero-btn-ghost" href={telHref(0)} data-lead="call" data-lead-location="menu-page">
              <Phone size={18} strokeWidth={2.5} aria-hidden="true" />
              Call {business.phonesDisplay[0]}
            </a>
          </div>
        </section>

        <div id="items" className="mp-body">
          <p className="menu-updated">
            Menu updated <time dateTime={menuUpdated}>{menuUpdatedLabel}</time> · Prices in PKR · Add items to your cart, then
            check out on WhatsApp
          </p>
          <div className="mp-sections">
            {categories.map((c, i) => (
              <section key={c.slug} id={c.slug} aria-labelledby={`title-${c.slug}`}>
                <h2 id={`title-${c.slug}`} className="mp-title">
                  {c.name}
                </h2>
                <DishList category={c} eagerFirst={i === 0} />
              </section>
            ))}
          </div>
          {children}
          <nav className="mp-more" aria-labelledby="more-title">
            <h2 id="more-title" className="mp-title">
              {current ? 'More from the menu' : 'Browse by category'}
            </h2>
            <ul>
              {current && (
                <li>
                  <a href="/menu/">Full menu</a>
                </li>
              )}
              {menuPages
                .filter((p) => p.slug !== current?.slug)
                .map((p) => (
                  <li key={p.slug}>
                    <a href={menuPagePath(p)}>{p.name}</a>
                  </li>
                ))}
            </ul>
          </nav>
          <GuideLinks title="Guides" guides={current ? guidesForMenuPage(current.slug) : guides} />
        </div>
      </main>
      <Footer home={false} />
      <MobileOrderBar />
      <Cart />
      <LeadTracker />
    </>
  );
}
