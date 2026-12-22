import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  devIndicators: false, // the dev-mode "N" badge covers the page corner
  images: {
    // TMDB's own poster sizes, not Vercel's metered optimizer (lib/posterLoader.ts).
    loader: "custom",
    loaderFile: "./lib/posterLoader.ts",
    imageSizes: [92, 154, 185],
    deviceSizes: [342, 500, 780],
  },
};

export default function config(phase: string): NextConfig {
  // NEXT_PUBLIC_API_URL is baked into the bundle at build time. Without it a
  // production build would silently point every visitor at localhost, so fail
  // the build instead.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.NEXT_PUBLIC_API_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not set. Set it to the deployed API origin before building."
    );
  }
  return nextConfig;
}
