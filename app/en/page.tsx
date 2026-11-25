import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.name,
  description: site.locales.en.intro,
  alternates: { canonical: "/en" },
  openGraph: { title: site.name, description: site.locales.en.intro, type: "website" },
};

export default function EnHome() {
  return <Landing lang="en" />;
}
