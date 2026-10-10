import Icon from "@/components/Icons";
import Emblem from "@/components/Emblem";
import { site } from "@/lib/site";

export default function Home() {
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  return (
    <main className="page" id="top">
      <div className="shell">
        {/* ---------------- Header ---------------- */}
        <header className="header">
          <a className="brand" href="#top" aria-label={site.name}>
            <span className="brand-mark">Q</span>
            <span className="brand-name">{site.name}</span>
          </a>
          <span className="badge">
            <i className="badge-dot" aria-hidden="true" />
            {site.badge}
          </span>
        </header>

        {/* ---------------- Hero ---------------- */}
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker">{site.kicker}</p>
            <h1>
              <span>{site.titleLine1}</span>
              <span className="grad">{site.titleLine2}</span>
            </h1>
            <p className="english">{site.englishLine}</p>
            <p className="lead">{site.heroText}</p>

            <div className="actions">
              <a className="btn btn-primary" href={site.ctaPrimary.href}>
                {site.ctaPrimary.label}
                <Icon name="arrow" size={17} />
              </a>
              <a className="btn btn-ghost" href={site.ctaSecondary.href}>
                {site.ctaSecondary.label}
              </a>
            </div>

            <ul className="caps" aria-label="核心能力">
              {site.capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <Emblem />
          </div>
        </section>

        {/* ---------------- Footer ---------------- */}
        <footer className="footer" id="about">
          <span className="colophon">
            © {year} {site.name} · {site.incorporation}
          </span>
          <div className="contact">
            <span className="contact-label">联系</span>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="contact-links">
              {links.map((l) => (
                <a
                  key={l.type}
                  href={l.href}
                  target={l.type === "mail" ? undefined : "_blank"}
                  rel={l.type === "mail" ? undefined : "noreferrer"}
                  aria-label={l.label}
                  title={l.label}
                >
                  <Icon name={l.type} size={17} />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
