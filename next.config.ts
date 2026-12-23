import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in `out/`: upload to any static host (cPanel public_html).
  output: 'export',
  // Folder URLs (menu/index.html). Required: public/menu/ makes /menu a real folder on Apache.
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
    // Keep in sync with WIDTHS in scripts/optimize-images.mjs.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [384],
  },
  poweredByHeader: false,
};

export default nextConfig;
