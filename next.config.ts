import type { NextConfig } from "next";
import { aliases, pagePath } from "./lib/content";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://api.accredible.com/v1/credentials/7z2vom3t/artifact/badge"),
    ],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      ...Object.entries(aliases).map(([from, to]) => ({
        source: `/${from}`,
        destination: pagePath(to),
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
