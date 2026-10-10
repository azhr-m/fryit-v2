import { ImageResponse } from 'next/og';
import { business } from '@/data/business';
import { BrandCoin, COLORS, loadGoogleFont } from '@/lib/brandImage';

const size = { width: 1200, height: 630 };
export const dynamic = 'force-static';

export async function GET() {
  const headline = 'Hot, fast, handed over.';
  const sub = `${business.service} · Satellite Town, Gujranwala`;
  const [heading, body] = await Promise.all([
    loadGoogleFont('Caprasimo', 400, `Fry It${headline}`),
    loadGoogleFont('Figtree', 800, sub.toUpperCase() + business.cuisines.join(' · ').toUpperCase()),
  ]);
  const fonts = [
    ...(heading ? [{ name: 'Caprasimo', data: heading, weight: 400 as const }] : []),
    ...(body ? [{ name: 'Figtree', data: body, weight: 800 as const }] : []),
  ];

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 32,
        padding: '0 88px',
        background: COLORS.ink,
        color: '#ffffff',
        fontFamily: 'Figtree',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <BrandCoin size={112} />
        <div style={{ fontFamily: 'Caprasimo', fontSize: 76, lineHeight: 1 }}>Fry It</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Caprasimo', fontSize: 112, lineHeight: 0.95 }}>
        <span>Hot, fast,</span>
        <span>handed over.</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div
          style={{
            background: '#AF5F2B',
            borderRadius: 999,
            padding: '10px 24px',
            flexShrink: 0,
            whiteSpace: 'nowrap',
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          {business.service}
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          {business.cuisines.join(' · ')}
        </div>
      </div>
    </div>,
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
