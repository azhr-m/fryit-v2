'use client';

import type { ImageLoaderProps } from 'next/image';

/**
 * Static-export image loader: maps a static import
 * (`/_next/static/media/hero.<hash>.jpg`) to the WebP that
 * scripts/optimize-images.mjs generated (`/img/hero-<width>.webp`).
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const name = src.split('/').pop()!.split('.')[0];
  return `/img/${name}-${width}.webp`;
}
