import type { Metadata } from "next";
import Justice from "@/components/Justice";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.justice.headline,
  description: site.justice.headline,
};

export default function Home() {
  return <Justice />;
}
