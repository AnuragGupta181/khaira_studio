/*
  Shared layout for the legal and support pages (legal/*, help, accessibility, report-abuse).
  A calm document page on the design kit: a short header, a plain table of contents
  (a list on phones, a left column from 1024px, never sticky), then one h2 per section.
  Styles live in legal.css. Props stay { title, subtitle, lastUpdated, sections }.
*/
import "./legal.css";

export default function LegalPageLayout({ title, subtitle, lastUpdated, sections = [] }) {
  const list = Array.isArray(sections) ? sections : [];

  return (
    <main id="top" className="legal">
      <div className="wrap">
        <header className="legal__head">
          <h1>{title}</h1>
          {subtitle && <p className="legal__lead">{subtitle}</p>}
          {lastUpdated && (
            <p className="legal__meta">
              Last updated {lastUpdated}. Khaira Digital Solutions Private Limited.
            </p>
          )}
        </header>

        <div className="legal__body">
          {list.length > 1 && (
            <nav className="legal__toc" aria-label="On this page">
              <p className="legal__toc-label">On this page</p>
              <ol>
                {list.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <article className="legal__doc">
            {list.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.heading}</h2>
                <div className="legal__text">{s.content}</div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
