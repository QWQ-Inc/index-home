import type { Metadata } from "next";
import Memorial from "@/components/Memorial";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.tribute.name}, ${site.tribute.dates}`,
  description: `${site.tribute.name} (${site.tribute.dates})`,
};

// 永久纪念路径：只要代码在，/buffett 始终指向这个页面。
export default function Buffett() {
  return <Memorial />;
}
