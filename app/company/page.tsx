import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.name,
  description: site.locales.zh.intro,
};

export default function Company() {
  return <Landing lang="zh" />;
}
