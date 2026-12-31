import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // app/global-not-found.tsx: needed because the site has two root layouts.
  experimental: { globalNotFound: true },
};

export default nextConfig;
