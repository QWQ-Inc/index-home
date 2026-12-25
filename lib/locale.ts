"use client";

import { useEffect, useState } from "react";
import { site, type Locale } from "@/lib/site";

const KEY = "qwq-lang";
const LOCALES = Object.keys(site.locales) as Locale[];

/** 根据浏览器语言选择；无匹配默认英文。 */
export function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  const prefs =
    navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
  for (const raw of prefs) {
    const l = (raw || "").toLowerCase();
    if (l.startsWith("ja")) return "ja";
    if (l.startsWith("zh")) {
      return /(^zh-(hant|tw|hk|mo))|hant|tw|hk|mo/.test(l) ? "zh-Hant" : "zh";
    }
    if (l.startsWith("en")) return "en";
  }
  return "en";
}

/**
 * 语言状态：首次挂载时读 localStorage 的手动选择，没有则按浏览器语言；
 * 切换时写回 localStorage，这样跨页面导航不会丢失选择。
 */
export function useLocale(): [Locale, (l: Locale) => void] {
  // SSR 与首次客户端渲染都用 en，挂载后再切换（避免 hydration 不一致）。
  const [lang, setLangState] = useState<Locale>("en");

  useEffect(() => {
    let initial: Locale | null = null;
    try {
      const saved = localStorage.getItem(KEY);
      if (saved && (LOCALES as string[]).includes(saved)) initial = saved as Locale;
    } catch {}
    setLangState(initial ?? detectLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = site.locales[lang].htmlLang;
  }, [lang]);

  const setLang = (l: Locale) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {}
  };

  return [lang, setLang];
}

export type NavGroup = { title: string; items: { slug: string; label: string }[] };

/** 把语言无关的 navStructure 与当前语言文案合成菜单分区。 */
export function buildGroups(lang: Locale): NavGroup[] {
  const t = site.locales[lang];
  return site.navStructure.map((g) => ({
    title: t.groupTitles[g.id as keyof typeof t.groupTitles],
    items: g.items.map((slug) => ({
      slug,
      label: t.pageTitles[slug as keyof typeof t.pageTitles],
    })),
  }));
}
