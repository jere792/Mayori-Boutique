import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  adapterPath: require.resolve("./build/adapter.js"),
};

export default nextConfig;
