import type { NextConfig } from "next";

// Set by the GitHub Pages workflow (e.g. "/repo-name"). Empty for local dev
// and for user/organization sites or custom domains served from the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
