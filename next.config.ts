import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 only allows quality 75 unless listed here.
    qualities: [75, 95],
  },
  // The old Google Sites addresses, so existing links and search results still work.
  async redirects() {
    return [
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/availability", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
