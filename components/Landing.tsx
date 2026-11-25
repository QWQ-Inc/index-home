import Icon from "@/components/Icons";
import HtmlLang from "@/components/HtmlLang";
import { site, type Locale } from "@/lib/site";

export default function Landing({ lang }: { lang: Locale }) {
  const t = site.locales[lang];
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  return (
    <main className="page">
      <HtmlLang lang={t.htmlLang} />

      <a className="lang-switch" href={t.other.href} aria-label={t.other.aria}>
        {t.other.label}
      </a>

      <article className="card">
        <div className="lockup">
          <span className="name">{site.name}</span>
        </div>
        {t.subName && <p className="cn-name">{t.subName}</p>}

        <p className="intro">{t.intro}</p>

        <p className="contact">
          <span className="tag">{t.contactLabel}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>

        <p className="address">
          <span className="addr-label">{t.addressLabel}</span>
          {site.address}
        </p>

        <footer className="ft">
          <span className="copyright">
            © {year} {site.name} · {site.incorporation}
          </span>
          {links.length > 0 && (
            <span className="socials">
              {links.map((l) => (
                <a
                  key={l.type}
                  href={l.href}
                  target={l.type === "mail" ? undefined : "_blank"}
                  rel={l.type === "mail" ? undefined : "noreferrer"}
                  aria-label={l.label}
                  title={l.label}
                >
                  <Icon name={l.type} size={16} />
                </a>
              ))}
            </span>
          )}
        </footer>
      </article>
    </main>
  );
}
