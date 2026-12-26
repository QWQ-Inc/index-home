import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import HashBuffett from "@/components/HashBuffett";
import Toaster from "@/components/Toaster";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: `${site.name}`,
  description: site.locales.en.intro,
  keywords: ["QWQ", "QWQ Inc", "库哇库", "cloud", "network", "software", "Delaware"],
  openGraph: { title: site.name, description: site.locales.en.intro, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <HashBuffett />
        <PageTransition>{children}</PageTransition>
        <Toaster />
      </body>
    </html>
  );
}
