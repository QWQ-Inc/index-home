import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name}`,
  description: site.locales.zh.intro,
  keywords: ["QWQ", "QWQ Inc", "库哇库", "云计算", "网络", "软件", "科技", "Delaware"],
  openGraph: { title: site.name, description: site.locales.zh.intro, type: "website" },
};

export default function Home() {
  return <Landing />;
}
