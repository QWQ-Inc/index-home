import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import HashBuffett from "@/components/HashBuffett";

export const metadata: Metadata = {
  title: `${site.name}`,
  description: site.locales.zh.intro,
  keywords: ["QWQ", "QWQ Inc", "库哇库", "云计算", "网络", "软件", "科技", "Delaware"],
  openGraph: { title: site.name, description: site.locales.zh.intro, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <HashBuffett />
        {children}
      </body>
    </html>
  );
}
