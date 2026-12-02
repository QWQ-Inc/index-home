import type { Metadata } from "next";
import Memorial from "@/components/Memorial";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.tribute.name}, ${site.tribute.dates}`,
  description: `${site.tribute.name} (${site.tribute.dates})`,
};

export default function Home() {
  return <Memorial />;
}
