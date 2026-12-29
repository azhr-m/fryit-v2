import { Phone } from 'lucide-react';
import { telHref, business } from '@/data/business';
import { whatsappUrl } from '@/lib/whatsapp';
import { Cart } from './Cart';
import { Footer } from './Footer';
import { Header } from './Header';
import { LeadTracker } from './LeadTracker';
import { MobileOrderBar } from './MobileOrderBar';
import { WhatsAppIcon } from './WhatsAppIcon';

type Props = {
  h1: string;
  intro: string;
  /** The guide being shown; omit on the index. */
  current?: string;
  children: React.ReactNode;
};

/** Shared layout for /guides/ and /guides/<slug>/. Plain <a> links for the reason given in MenuPageShell. */
export function GuideShell({ h1, intro, current, children }: Props) {
  return (
    <>
      <a href="#guide" className="skip-link">
        Skip to guide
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
                  <a href="/guides/">Guides</a>
                </li>
              )}
              <li aria-current="page">{current ?? 'Guides'}</li>
            </ol>
          </nav>
          <h1 id="page-title" className="h2 guide-h1">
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
              data-lead-location="guide"
            >
              <WhatsAppIcon size={22} />
              Order on WhatsApp
            </a>
            <a className="hero-btn hero-btn-ghost" href={telHref(0)} data-lead="call" data-lead-location="guide">
              <Phone size={18} strokeWidth={2.5} aria-hidden="true" />
              Call {business.phonesDisplay[0]}
            </a>
          </div>
        </section>
        <div id="guide" className="mp-body">
          {children}
        </div>
      </main>
      <Footer home={false} />
      <MobileOrderBar />
      <Cart />
      <LeadTracker />
    </>
  );
}
