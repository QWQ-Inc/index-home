"use client";

import Icon from "@/components/Icons";
import NavMenu from "@/components/NavMenu";
import LangSwitch from "@/components/LangSwitch";
import InfoPopover from "@/components/InfoPopover";
import { site } from "@/lib/site";
import { useLocale, buildGroups } from "@/lib/locale";

export default function Landing() {
  const [lang, setLang] = useLocale();
  const t = site.locales[lang];
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  return (
    <main className="page">
      <NavMenu groups={buildGroups(lang)} menuLabel={t.menuLabel} closeLabel={t.closeLabel} />

      <LangSwitch lang={lang} onChange={setLang} label={t.langLabel} />

      <section className="hero">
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
            <span className="meta-val">
              <InfoPopover
                value={site.regNo}
                title={t.regPopTitle}
                image={site.regImage}
                imageAlt={t.regImageAlt}
                copyText={`QWQ INC. ${site.regNo}`}
                copyLabel={t.regCopy}
                copiedLabel={t.regCopied}
                verifyHref={site.regSearchUrl}
                verifyLabel={t.regVerify}
              />
            </span>
            <span className="meta-label">{t.leiLabel}</span>
            <span className="meta-val">
              <InfoPopover
                value={site.lei}
                mono
                title={t.leiPopTitle}
                code={site.lei}
                desc={t.leiPopDesc}
                copyText={site.lei}
                copyLabel={t.leiCopy}
                copiedLabel={t.regCopied}
                verifyHref={site.leiUrl}
                verifyLabel={t.leiVerify}
              />
            </span>
          </div>
        </article>
      </section>

      <footer className="site-footer">
        <div className="ft">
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
        </div>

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
      </footer>
    </main>
  );
}
