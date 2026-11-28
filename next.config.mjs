import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/app-dev", destination: "/app-icon-studio", permanent: true }];
  },
};

initOpenNextCloudflareForDev();

export default nextConfig;
