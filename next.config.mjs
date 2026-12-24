import { execSync } from "node:child_process";

// 构建时取当前提交哈希前 6 位；取不到则回退到平台可能提供的环境变量，再不行留空。
function commitShort() {
  try {
    return execSync("git rev-parse HEAD", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim()
      .slice(0, 6);
  } catch {
    const env =
      process.env.SOURCE_COMMIT ||
      process.env.GIT_COMMIT ||
      process.env.COMMIT_SHA ||
      "";
    return env.slice(0, 6);
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  env: { NEXT_PUBLIC_COMMIT: commitShort() },

  // 缓存策略：HTML 页面不让 CDN 长缓存（更新即时生效，无需手动清缓存）；
  // /_next/static 等带哈希的静态资源仍由 Next 默认长缓存（immutable）。
  async headers() {
    const htmlNoCDNCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=0, s-maxage=0, must-revalidate",
      },
    ];
    return [
      { source: "/", headers: htmlNoCDNCache },
      { source: "/buffett", headers: htmlNoCDNCache },
    ];
  },
};

export default nextConfig;
