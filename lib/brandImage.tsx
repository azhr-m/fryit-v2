import { FLAME_INNER, FLAME_OUTER } from '@/components/Logo';

const COLORS = { ink: '#000000', cream: '#F5EAD8', outer: '#8C491A', inner: '#F6A06B', accent: '#C67139' };

/** Cream coin with the two-layer flame, for ImageResponse (satori: no CSS vars). */
export function BrandCoin({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 9999,
        background: COLORS.cream,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={size * 0.46} height={size * 0.58} viewBox="0 0 56 70">
        <path d={FLAME_OUTER} fill={COLORS.outer} />
        <path d={FLAME_INNER} fill={COLORS.inner} />
      </svg>
    </div>
  );
}

/** Square app icon: coin on black. */
export function AppIcon({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: COLORS.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BrandCoin size={Math.round(size * 0.78)} />
    </div>
  );
}

/**
 * Loads a Google Font as TTF for satori. Returns undefined when offline so
 * the build never fails on a font fetch.
 */
export async function loadGoogleFont(family: string, weight: number, text: string) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return undefined;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : undefined;
  } catch {
    return undefined;
  }
}

export { COLORS };
