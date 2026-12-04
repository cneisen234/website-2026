import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 for the app screenshots, whose small text blurs at the default 75.
  images: { qualities: [75, 90] },
  // The pricing page was folded into Contact (Chris, 2026-12-04); old links still land somewhere useful.
  redirects: async () => [{ source: '/pricing', destination: '/contact', permanent: true }],
};

export default nextConfig;
