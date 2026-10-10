import Icon from "@/components/Icons";
import { site } from "@/lib/site";

export default function Home() {
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  return (
    <main className="page" id="top">
      <section className="site-shell" aria-label={`${site.name} 首页`}>
        {/* ---------------- Header ---------------- */}
        <header className="site-header">
          <div className="brand-lockup">
            <span className="brand-logo" aria-label={site.name}>
              <span className="brand-mark">Q</span>
              <span className="brand-name">{site.name}</span>
            </span>
            <span className="brand-sub">{site.brandLabel}</span>
          </div>
          <div className="system-status" aria-label={`${site.name} 在线`}>
            <span>{site.est}</span>
            <span className="online">
              <i aria-hidden="true" /> ONLINE
            </span>
          </div>
        </header>

        {/* ---------------- Hero ---------------- */}
        <section className="hero-card">
          <div className="hero-copy">
            <div className="hero-code" aria-hidden="true">
              <span>GLOBAL LINK / 01</span>
              <i />
            </div>
            <p className="eyebrow">{site.eyebrow}</p>
            <h1>
              <span className="title-line title-line-one">{site.titleLine1}</span>
              <span className="title-line title-line-two">
                {site.titleLine2}
                <span className="title-slash">/</span>
              </span>
            </h1>
            <p className="hero-text">{site.heroText}</p>
            <div className="hero-index" aria-hidden="true">
              {site.index.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </div>

          <div className="scope-stage" aria-hidden="true">
            <div className="scope-frame">
              <div className="scope">
                <span className="sweep" />
                <span className="orbit orbit-1" />
                <span className="orbit orbit-2" />
                <span className="orbit orbit-3" />
                <span className="core" />
                <i className="node node-a" />
                <i className="node node-b" />
                <i className="node node-c" />
              </div>
            </div>
            <div className="scope-meta">
              <span>{site.coordinate}</span>
              <span>{site.coverage}</span>
            </div>
          </div>
          <span className="corner-label" aria-hidden="true">
            QWQ / {year}
          </span>
        </section>

        {/* ---------------- Footer ---------------- */}
        <footer className="site-footer">
          <div className="contact-area">
            <span className="contact-label">联系方式</span>
            <div className="contact-links" aria-label="联系方式">
              {links.map((l) => (
                <a
                  key={l.type}
                  href={l.href}
                  target={l.type === "mail" ? undefined : "_blank"}
                  rel={l.type === "mail" ? undefined : "noreferrer"}
                  aria-label={l.label}
                  title={l.label}
                >
                  <Icon name={l.type} size={18} />
                </a>
              ))}
            </div>
          </div>

          <span className="colophon">
            © {year} {site.name} · {site.incorporation}
          </span>
        </footer>
      </section>
    </main>
  );
}
