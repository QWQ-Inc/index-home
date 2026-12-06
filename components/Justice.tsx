import { site } from "@/lib/site";

export default function Justice() {
  const j = site.justice;
  return (
    <main className="justice">
      <a className="memorial-brand" href="/company" aria-label={`${site.name} — back to QWQ`}>
        <img
          className="memorial-back"
          src="/back-to-qwq.png"
          alt={`${site.name} — back to QWQ`}
          width={1979}
          height={340}
        />
      </a>

      <section className="justice-body">
        <h1 className="justice-title">{j.headline}</h1>
        {j.subline && <p className="justice-sub">{j.subline}</p>}

        {j.photo ? (
          <img className="justice-photo" src={j.photo} alt={j.photoAlt} />
        ) : (
          <div className="justice-photo-ph" aria-hidden="true">
            照片待提供 / photo
          </div>
        )}

        {j.statement.length > 0 ? (
          <div className="justice-statement">
            {j.statement.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : (
          <p className="justice-statement justice-ph" aria-hidden="true">
            声明与诉求待提供 / statement to be added
          </p>
        )}

        {j.closing && <p className="justice-closing">{j.closing}</p>}
      </section>
    </main>
  );
}
