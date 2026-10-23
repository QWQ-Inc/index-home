import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name}`,
  description: site.intro,
  keywords: ["QWQ", "QWQ Inc", "云计算", "网络", "软件", "科技", "Delaware"],
  openGraph: { title: site.name, description: site.intro, type: "website" },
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
