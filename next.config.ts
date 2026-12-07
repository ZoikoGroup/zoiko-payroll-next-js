import type { NextConfig } from "next";

// All legacy redirects that used to live here are now handled by the web
// server (Caddy), because static export does not support Next.js redirects().
// See the Caddyfile block for zoikopayroll.com.

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
