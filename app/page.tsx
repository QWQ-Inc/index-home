import Icon from "@/components/Icons";
import { site } from "@/lib/site";

export default function Home() {
  const year = new Date().getFullYear();
  const links = site.links.filter((l) => l.href && l.href.trim() !== "");

  return (
    <main className="page">
      <article className="card">
        <div className="lockup">
          <span className="sq">Q</span>
          <span className="name">{site.name}</span>
        </div>
        <p className="cn-name">{site.cnName}</p>

        <p className="intro">{site.intro}</p>

        <p className="contact">
          <span className="tag">{site.contactLabel}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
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
