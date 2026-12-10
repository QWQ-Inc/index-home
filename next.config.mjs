/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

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
