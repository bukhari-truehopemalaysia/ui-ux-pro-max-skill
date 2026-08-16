import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exabytes EBiz 17 AI Plus (shared Plesk hosting) has no persistent Node.js
  // runtime for SSR/API routes, so this ships as a static export served by
  // Nginx directly from disk. See DEPLOY.md.
  output: "export",
  trailingSlash: true,
  images: {
    // No image optimization server on static hosting; all imagery here is
    // either procedural (3D canvas) or plain <img>/next/image with this flag.
    unoptimized: true,
  },
};

export default nextConfig;
