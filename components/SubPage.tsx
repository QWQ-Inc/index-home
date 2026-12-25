"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import NavMenu from "@/components/NavMenu";
import LangSwitch from "@/components/LangSwitch";
import { site } from "@/lib/site";
import { useLocale, buildGroups } from "@/lib/locale";

// 把段落里的 [文字](链接) 渲染成链接，其余按原文。
function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const href = m[2];
    const external = /^https?:\/\//.test(href);
    out.push(
      <a key={i++} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function SubPage({ slug }: { slug: string }) {
  const [lang, setLang] = useLocale();
  const t = site.locales[lang];
  const title = t.pageTitles[slug as keyof typeof t.pageTitles];
  const body = (t.pageBody as Record<string, string[]>)[slug] ?? [];

  return (
    <main className="page subpage">
      <NavMenu groups={buildGroups(lang)} menuLabel={t.menuLabel} closeLabel={t.closeLabel} />
      <LangSwitch lang={lang} onChange={setLang} label={t.langLabel} />

      <article className="subpage-card">
        <Link className="subpage-back" href="/">
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.backHome}
        </Link>
        <Link className="lockup" href="/" aria-label={site.name}>
          <img className="logo" src="/qwq-wordmark.png" alt={site.name} width={992} height={147} />
        </Link>
        <h1 className="subpage-title">{title}</h1>

        {slug === "contact" ? (
          <div className="subpage-contact">
            <p className="contact">
              <span className="tag">{t.contactLabel}</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <div className="meta">
              <span className="meta-label">{t.phoneLabel}</span>
              <span className="meta-val">
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
              </span>
              <span className="meta-label">{t.addressLabel}</span>
              <span className="meta-val">{site.address}</span>
            </div>
          </div>
        ) : body.length > 0 ? (
          <div className="subpage-body">
            {body.map((para, i) => (
              <p key={i}>{renderInline(para)}</p>
            ))}
          </div>
        ) : (
          <p className="subpage-soon">{t.comingSoon}</p>
        )}
      </article>
    </main>
  );
}
