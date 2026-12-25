"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icons";
import NavMenu from "@/components/NavMenu";
import { site, type Locale } from "@/lib/site";

const LOCALES = Object.keys(site.locales) as Locale[];

/** 根据浏览器语言选择；无匹配默认英文。 */
function detectLocale(): Locale {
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

export default function Landing() {
  // 服务端与首次客户端渲染都用 en，挂载后再按浏览器语言切换（避免 hydration 不一致）。
  const [lang, setLang] = useState<Locale>("en");
  const t = site.locales[lang];
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  useEffect(() => {
    setLang(detectLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  return (
    <main className="page">
      <NavMenu groups={t.nav} menuLabel={t.menuLabel} closeLabel={t.closeLabel} />

      <div className="lang-switch" role="group" aria-label="Language">
        {LOCALES.map((l) => (
          <button
            key={l}
            type="button"
            className={`lang-opt${l === lang ? " active" : ""}`}
            aria-pressed={l === lang}
            onClick={() => setLang(l)}
          >
            {site.locales[l].switchLabel}
          </button>
        ))}
      </div>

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

        <div className="fineprint">
          <p>{t.copyrightNotice}</p>
          <p>{t.eeo}</p>
        </div>

        {process.env.NEXT_PUBLIC_COMMIT && (
          <div className="commit">
            <a
              href={`${site.repoUrl}/commit/${process.env.NEXT_PUBLIC_COMMIT}`}
              target="_blank"
              rel="noreferrer"
              title={`commit ${process.env.NEXT_PUBLIC_COMMIT}`}
            >
              {process.env.NEXT_PUBLIC_COMMIT.slice(0, 6)}
            </a>
          </div>
        )}
      </article>
    </main>
  );
}
