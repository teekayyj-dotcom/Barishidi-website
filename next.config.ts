import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts"
  },
  async redirects() {
    return [
      {
        source: '/collections/san-pham-moi',
        destination: '/collections',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
