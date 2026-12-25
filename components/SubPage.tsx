"use client";

import Link from "next/link";
import NavMenu from "@/components/NavMenu";
import LangSwitch from "@/components/LangSwitch";
import { site } from "@/lib/site";
import { useLocale, buildGroups } from "@/lib/locale";

export default function SubPage({ slug }: { slug: string }) {
  const [lang, setLang] = useLocale();
  const t = site.locales[lang];
  const title = t.pageTitles[slug as keyof typeof t.pageTitles];

  return (
    <main className="page subpage">
      <NavMenu groups={buildGroups(lang)} menuLabel={t.menuLabel} closeLabel={t.closeLabel} />
      <LangSwitch lang={lang} onChange={setLang} label={t.langLabel} />

      <article className="subpage-card">
        <Link className="lockup" href="/" aria-label={site.name}>
          <img className="logo" src="/qwq-wordmark.png" alt={site.name} width={992} height={147} />
        </Link>
        <h1 className="subpage-title">{title}</h1>
        <p className="subpage-soon">{t.comingSoon}</p>
      </article>
    </main>
  );
}
