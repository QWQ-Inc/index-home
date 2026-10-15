import Icon from "@/components/Icons";
import { site } from "@/lib/site";

export default function Home() {
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  return (
    <main className="page" id="top">
      <div className="frame">
        {/* ---------------- Header ---------------- */}
        <header className="hd">
          <a className="wordmark" href="#top" aria-label={site.name}>
            <span className="sq">Q</span>
            <span>{site.name}</span>
          </a>
          <span className="hd-meta">{site.headerMeta}</span>
        </header>

        {/* ---------------- Hero ---------------- */}
        <section className="hero">
          <div className="hero-main">
            <p className="eyebrow">{site.eyebrow}</p>
            <h1>
              <span className="l1">{site.headlineLine1}</span>
              <span className="l2">
                {site.headlineLead}
                <span className="mark">{site.headlineMark}</span>
                {site.headlineTail}
              </span>
            </h1>
            <p className="lead">{site.lead}</p>
            <div className="cta-row">
              <a className="btn" href={site.ctaPrimary.href}>
                {site.ctaPrimary.label}
                <Icon name="arrow" size={16} />
              </a>
              <a className="email-inline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>

          <aside className="panel" aria-hidden="true">
            <span className="panel-tag">{site.panelTag}</span>
            <div className="panel-lines">
              {site.panelLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <span className="panel-foot">{site.panelFoot}</span>
          </aside>
        </section>

        {/* ---------------- Index ---------------- */}
        <div className="index">
          {site.services.map((s) => (
            <div className="idx" key={s.no}>
              <span className="idx-no">{s.no}</span>
              <span className="idx-name">{s.name}</span>
            </div>
          ))}
        </div>

        {/* ---------------- Footer ---------------- */}
        <footer className="ft">
          <span className="colophon">
            © {year} {site.name} · {site.incorporation}
          </span>
          <div className="ft-links">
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
          </div>
        </footer>
      </div>
    </main>
  );
}
