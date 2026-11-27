import type { NextConfig } from "next";
import { currentPageDesigns, designHref } from "./features/figma/routes";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingIncludes: {
    "/design/[frame]": ["./features/figma/frames/*.json"],
  },

  async redirects() {
    return [{ source: "/subscription", destination: "/browse/trackpacks", permanent: false }];
  },

  async rewrites() {
    return {
      beforeFiles: Object.entries(currentPageDesigns).map(([source, frame]) => ({
        source,
        destination: designHref(frame),
      })),
      afterFiles: [],
      fallback: [],
    };
  },

  images: {
    domains: ["localhost", "127.0.0.1"],
    loader: "custom",
    loaderFile: "./loader.ts",
  },
};

export default nextConfig;