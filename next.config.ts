import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/why-us",
        destination: "/why-bob",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
