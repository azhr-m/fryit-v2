export const FLAME_OUTER =
  'M28 2 C 40 18, 54 28, 50 44 A 22 22 0 0 1 6 44 C 3 31, 14 28, 18 16 C 22 26, 24 28, 28 30 C 30 22, 29 12, 28 2 Z';
export const FLAME_INNER = 'M28 34 C 36 42, 40 46, 38 53 A 10 10 0 0 1 18 53 C 17 46, 24 42, 28 34 Z';

type FlameProps = { width?: number | string; height?: number | string; intro?: boolean };

/** Two-layer flame: outer accent-700, inner accent-400. */
export function Flame({ width = 20, height = 25, intro = false }: FlameProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 56 70"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: 'visible' }}
    >
      <path
        d={FLAME_OUTER}
        fill="var(--accent-700)"
        className={intro ? 'intro-flame-out' : undefined}
        data-intro={intro || undefined}
      />
      <path
        d={FLAME_INNER}
        fill="var(--accent-400)"
        className={intro ? 'intro-flame-in' : undefined}
        data-intro={intro || undefined}
      />
    </svg>
  );
}

/** Cream coin + flame + "Fry It" wordmark. Sizing comes from the parent's CSS. */
export function Logo({ flame = { width: 20, height: 25 } }: { flame?: { width: number; height: number } }) {
  return (
    <>
      <span className="logo-coin">
        <Flame {...flame} />
      </span>
      <span className="logo-word">Fry It</span>
    </>
  );
}
