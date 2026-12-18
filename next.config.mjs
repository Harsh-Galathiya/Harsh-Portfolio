import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Keep static production builds within a modest memory budget on local machines.
  experimental: { cpus: 2 },
  async redirects() {
    return [{ source: "/app-dev", destination: "/app-icon-studio", permanent: true }];
  },
};

initOpenNextCloudflareForDev();

export default nextConfig;
