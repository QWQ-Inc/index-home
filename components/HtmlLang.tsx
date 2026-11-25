"use client";

import { useEffect } from "react";

/** 根据当前页面语言设置 <html lang>，便于 SEO / 无障碍。 */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
