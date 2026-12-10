"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icons";
import { site, type Locale } from "@/lib/site";

/**
 * 公司主页：中英就地切换（点右上角按钮换语言，网址始终是 /）。
 */
export default function Landing({ initial = "zh" }: { initial?: Locale }) {
  const [lang, setLang] = useState<Locale>(initial);
  const t = site.locales[lang];
  const other: Locale = lang === "zh" ? "en" : "zh";
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  return (
    <main className="page">
      <button
        className="lang-switch"
        type="button"
        onClick={() => setLang(other)}
        aria-label={t.other.aria}
      >
        {t.other.label}
      </button>

      <article className="card">
        <div className="lockup">
          <img className="logo" src="/qwq-wordmark.png" alt={site.name} width={992} height={147} />
        </div>
        {t.subName && <p className="cn-name">{t.subName}</p>}

        <p className="intro">{t.intro}</p>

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
          <span className="meta-label">{t.regLabel}</span>
          <span className="meta-val">{site.regNo}</span>
          <span className="meta-label">{t.leiLabel}</span>
          <span className="meta-val">
            <a href={site.leiUrl} target="_blank" rel="noreferrer">
              {site.lei}
            </a>
          </span>
        </div>

        <footer className="ft">
          <span className="copyright">
            © {year} {site.name} · {site.incorporation}
          </span>
          {links.length > 0 && (
            <span className="socials">
              {links.map((l) => (
                <a
                  key={l.type}
                  className={l.type === "stripe" || l.type === "gleif" ? "brand" : undefined}
                  href={l.href}
                  target={l.type === "mail" ? undefined : "_blank"}
                  rel={l.type === "mail" ? undefined : "noreferrer"}
                  aria-label={l.label}
                  title={l.label}
                >
                  <Icon name={l.type} size={l.type === "stripe" || l.type === "gleif" ? 32 : 16} />
                </a>
              ))}
            </span>
          )}
        </footer>
      </article>
    </main>
  );
}
