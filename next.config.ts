import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The work list lives on Home now; case studies stay at /work/[slug].
  async redirects() {
    return [{ source: "/work", destination: "/#work", permanent: true }];
  },
};

export default nextConfig;
