import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

const description = site.heroText;

export const metadata: Metadata = {
  title: `${site.name} | 好的产品，连接世界`,
  description,
  keywords: ["QWQ", "QWQ Inc", "云计算", "网络", "软件", "科技", "cloud", "software"],
  openGraph: {
    title: site.name,
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
