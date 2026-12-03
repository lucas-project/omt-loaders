/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow a separate directory for staging static release output.
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  reactStrictMode: true,
  // Fully static SSG, same as apps/web (Cloudflare Pages).
  output: "export",
  images: { unoptimized: true },
  webpack: (config) => {
    // Loader sources live in plain .txt files so the code shown to users is
    // byte-for-byte the code that runs in the preview.
    config.module.rules.push({ test: /\.txt$/, type: "asset/source" });
    // Node 25 + Next 14: avoid the WasmHash race (same workaround as apps/web).
    if (config.output && config.output.hashFunction === "xxhash64") {
      config.output.hashFunction = "md5";
    }
    return config;
  },
};

export default nextConfig;
