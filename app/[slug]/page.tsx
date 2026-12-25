import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubPage from "@/components/SubPage";
import { site, pageSlugs } from "@/lib/site";

// 只静态生成已知 slug，其余 404。
export const dynamicParams = false;

export function generateStaticParams() {
  return pageSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const titles = site.locales.en.pageTitles as Record<string, string>;
  const title = titles[params.slug];
  return title ? { title: `${title} · ${site.name}` } : {};
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!pageSlugs.includes(params.slug)) notFound();
  return <SubPage slug={params.slug} />;
}
