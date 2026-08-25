import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    workerThreads: false,
  },
  images: {
    unoptimized: true,
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts"
  },
  generateBuildId: async () => {
    // Use a fixed build ID to prevent all static files from changing hashes on every build.
    // This is crucial for diff-based deployments like FTP-Deploy-Action to skip unchanged files.
    return 'barishidi-static-build';
  }
};

export default nextConfig;
