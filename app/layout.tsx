import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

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
    <html lang="zh-CN" className={`${sora.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
