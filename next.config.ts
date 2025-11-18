import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    appNavFailHandling: true,
    turbopackImportTypeBytes: true,
    globalNotFound: true,
    useWasmBinary: true,
    turbopackRemoveUnusedExports: true,
  }
};

export default nextConfig;
