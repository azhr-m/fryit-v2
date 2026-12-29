import { Cart } from '@/components/Cart';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { HowToOrder } from '@/components/HowToOrder';
import { LeadTracker } from '@/components/LeadTracker';
import { MenuGrid } from '@/components/MenuGrid';
import { MobileOrderBar } from '@/components/MobileOrderBar';
import { OrderBand } from '@/components/OrderBand';
import { OrderWithAi } from '@/components/OrderWithAi';
import { Stats } from '@/components/Stats';
import { pageJsonLd, toJsonLd } from '@/lib/jsonld';

export const dynamic = 'force-static';

export default function Home() {
  return (
    <>
      <a href="#menu" className="skip-link">
        Skip to menu
      </a>
      <Header />
      <main>
        <Hero />
        <Stats />
        <MenuGrid />
        <HowToOrder />
        <OrderBand />
        <OrderWithAi />
        <Faq />
      </main>
      <Footer />
      <MobileOrderBar />
      <Cart />
      <LeadTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(pageJsonLd()) }} />
    </>
  );
}
