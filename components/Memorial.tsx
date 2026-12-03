import { site } from "@/lib/site";

export default function Memorial() {
  const t = site.tribute;
  return (
    <main className="memorial">
      <a className="memorial-brand" href="/company" aria-label={`${site.name} — back to QWQ`}>
        <img src="/qwq-wordmark.png" alt={site.name} width={992} height={147} />
      </a>

      <section className="memorial-body">
        <h1 className="memorial-name">{t.name}</h1>
        <p className="memorial-dates">{t.dates}</p>

        <img
          className="memorial-photo"
          src={t.photo}
          alt={t.photoAlt}
          width={640}
          height={486}
        />

        <blockquote className="memorial-quote">“{t.quote}”</blockquote>
      </section>
    </main>
  );
}
