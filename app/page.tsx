import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name}`,
  description: site.locales.en.intro,
  keywords: ["QWQ", "QWQ Inc", "库哇库", "cloud", "network", "software", "Delaware"],
  openGraph: { title: site.name, description: site.locales.en.intro, type: "website" },
};

export default function Home() {
  return <Landing />;
}
