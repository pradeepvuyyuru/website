import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Keep unrelated lockfiles in the home directory out of project discovery.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
