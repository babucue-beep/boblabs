import type { NextConfig } from "next";
import { readFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync("./package.json", "utf8")) as {
  version?: string;
};
const commitSha =
  (process.env.WORKERS_CI_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA)?.slice(
    0,
    7,
  ) || "local";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_APP_VERSION: version || "0.1.0",
    NEXT_PUBLIC_BUILD_SHA: commitSha,
  },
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
