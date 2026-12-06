/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/* eslint-disable @next/next/no-html-link-for-pages -- plain links on purpose: the kit scripts bind on page load, so every jump is a full load */
/*
  type: service (site-kind other), the About page on the homepage's system
  deal: hero split (the About illustration on the right, one float card), moment picture-develops in #team,
        rhythm surface-pairs (#tools on the surface ground), nav, close and footer shared from the layout
  The photograph is a licensed stand-in from Wikimedia Commons; the illustration is drawn in code with anidoodle
  (source: ../khaira-art/src/canvas-core/about.ts). Tool icons are the tools' own marks in public/assets/icons.
*/
import { AI_SERVICES, COMPANY, ENGINEERING_SERVICES, MAIN_ACTION, PRODUCTS, TOOLS } from "@/lib/site";
import "./about.css";

export const metadata = {
  title: "About us",
  description:
    "Khaira Digital Solutions is a remote team that builds AI and software end to end: fine-tuned Llama and Mistral models, RAG search, agents, and the apps and cloud around them.",
  alternates: { canonical: "/about" },
};

const IMG = "/assets/img";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const Icon = ({ name }) => (
  <img className="ic ic-28 rows__icon" src={`/icons/${name}.png`} width="28" height="28" alt="" loading="lazy" decoding="async" />
);

const WAYS = [
  {
    title: "Calls and shared boards",
    line: "Video calls and one shared board; every decision is written down.",
  },
  {
    title: "Scope agreed in writing",
    line: "Users, data and the result first, then scope, stack and timeline.",
  },
  {
    title: "Tested on your own data",
    line: "The software and the model's answers are checked against your data.",
  },
  {
    title: "Supported after launch",
    line: "We ship to AWS, Azure or Google Cloud with CI/CD, then monitor it.",
  },
];

export default function AboutPage() {
  return (
    <main id="top">
      {/* HERO: split, the remote-team illustration on the right */}
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">A remote team for AI and software products</h1>
              <p className="hero__lead">
                One team builds the model, the data pipeline, the interface and the
                cloud it runs on. We also run {PRODUCTS.length} platforms of our own.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_ACTION.href}>
                  {MAIN_ACTION.label}
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="/projects">
                  See our products
                </a>
              </div>
            </div>
            <div className="hero__media hero__media--art span-6 start-7">
              <img
                src="/art/about.webp"
                width="1800"
                height="1200"
                alt="Three desks on separate pads, each linked by a blue line to one shared planning board"
                fetchPriority="high"
                decoding="async"
                data-source="client"
                data-subject="product"
              />
              <div className="ly-float">
                <div className="ly-float__row">
                  <span className="ly-live">In production</span>
                  <span>{PRODUCTS.length} platforms</span>
                </div>
                <div className="ly-float__title">
                  {PRODUCTS.map((p) => p.name).join(", ").replace(/, ([^,]*)$/, " and $1")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM: how the remote team works, beside one photograph that develops (picture-develops) */}
      <section className="section" id="team" style={{ "--hm": 2 }} aria-labelledby="team-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="team-h">
              How the team works. <span className="muted">Remote, with one plan.</span>
            </h2>
          </div>
          <div className="grid grid--top fill">
            <ul className="rows span-6">
              {WAYS.map((w) => (
                <li key={w.title}>
                  <span className="rows__name">{w.title}</span>
                  <p>{w.line}</p>
                </li>
              ))}
            </ul>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <img
                src={`${IMG}/photo-f200926909.webp`}
                srcSet={`${IMG}/photo-f200926909-500.webp 500w, ${IMG}/photo-f200926909-960.webp 960w, ${IMG}/photo-f200926909.webp 1280w`}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="853"
                alt="A woman on a video call at her laptop, working from home with notes in hand"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SERVICES: the two lists by name, with their icons */}
      <section className="section" id="services" style={{ "--hm": 2 }} aria-labelledby="services-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-h">
              Services we build. <span className="muted">From the model to the app around it.</span>
            </h2>
          </div>
          <div className="grid grid--top fill">
            <div className="span-6 svc-lists">
            <div className="stack-4">
              <h3 className="t-card">AI services</h3>
              <ul className="names">
                {AI_SERVICES.map((s) => (
                  <li key={s.name}>
                    <Icon name={s.icon} />
                    {s.name}
                  </li>
                ))}
              </ul>
              <p>
                <a className="link" href="/#ai">
                  See the AI services
                </a>
              </p>
            </div>
            <div className="stack-4">
              <h3 className="t-card">Software engineering</h3>
              <ul className="names">
                {ENGINEERING_SERVICES.map((s) => (
                  <li key={s.name}>
                    <Icon name={s.icon} />
                    {s.name}
                  </li>
                ))}
              </ul>
              <p>
                <a className="link" href="/#engineering">
                  See the engineering services
                </a>
              </p>
            </div>
            </div>
            <div className="frame frame--photo frame--fill span-6 start-7">
              <img
                className="frame__img"
                src={`${IMG}/photo-f102159114.webp`}
                srcSet={`${IMG}/photo-f102159114-500.webp 500w, ${IMG}/photo-f102159114-960.webp 960w, ${IMG}/photo-f102159114.webp 1280w`}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="853"
                alt="A laptop on a desk with code open in an editor"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS: the real tools by their own marks, then the company facts */}
      <section className="section ground-surface" id="tools" style={{ "--hm": 2 }} aria-labelledby="tools-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="tools-h">Tools we build with</h2>
            <p>Open-source models where they fit, the web stack we know well, and the cloud you already run.</p>
          </div>
          <div className="frame toolframe">
          <ul className="toolgrid">
            {TOOLS.map((t) => (
              <li key={t.id}>
                <img
                  className={t.land ? "toolgrid__ic toolgrid__ic--land" : "toolgrid__ic"}
                  src={`/assets/icons/${t.id}.svg`}
                  width={t.w}
                  height={t.h}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="toolgrid__name">{t.name}</span>
                <span className="toolgrid__role">{t.role}</span>
              </li>
            ))}
          </ul>
          </div>
          <dl className="facts grid">
            <div className="span-4">
              <dt>Company</dt>
              <dd>{COMPANY.legalName}</dd>
            </div>
            <div className="span-4">
              <dt>Team</dt>
              <dd>Remote, working with clients anywhere</dd>
            </div>
            <div className="span-4">
              <dt>Products</dt>
              <dd>{PRODUCTS.map((p) => p.name).join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
