import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export to /out, served by Firebase Hosting (see firebase.json).
  output: 'export',
  // Type errors now fail the build (previously ignored).
  typescript: { ignoreBuildErrors: false },
  // ESLint is not installed in this project yet; `npm run typecheck` + the build gate types.
  eslint: { ignoreDuringBuilds: true },
  images: {
    // Static export has no image-optimisation server; assets are pre-optimised (Phase 5).
    unoptimized: true,
  },
};

export default nextConfig;
