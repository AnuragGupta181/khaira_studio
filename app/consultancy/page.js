/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other), the Consultancy page on the homepage's system
  deal: hero photo (the planning-board photograph, the words in a solid box on its left),
        moment word-highlight in #review, nav, close and footer shared from the layout
  The photograph is a licensed stand-in from Wikimedia Commons (f36476412); the illustration is drawn in code
  with anidoodle (source: ../khaira-art/src/canvas-core/consultancy.ts). Tool icons are the tools' own marks.
*/
import { MAIN_ACTION, TOOLS } from "@/lib/site";
import "./consultancy.css";

export const metadata = {
  title: "Architecture and AI consultancy",
  description:
    "Architecture and AI consultancy from Khaira Digital Solutions: a one-to-one review of your system design, LLM plan or cloud setup with the engineers who build them.",
  alternates: { canonical: "/consultancy" },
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

const AREAS = [
  {
    name: "System design and APIs",
    icon: "backend",
    line: "Service boundaries, API security, database schemas and load balancing for web and SaaS products.",
  },
  {
    name: "LLMs and AI plans",
    icon: "llm-fine-tuning",
    line: "Which model to use, when to fine-tune, how to build a RAG pipeline and its vector database, and prompts that hold up.",
  },
  {
    name: "Cloud and DevOps",
    icon: "cloud",
    line: "Your AWS or Google Cloud setup, Kubernetes costs and the CI/CD pipelines that ship your code.",
  },
];

export default function ConsultancyPage() {
  return (
    <main id="top">
      {/* HERO: full-bleed photograph, the words in a solid box on its left */}
      <section className="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
        <picture className="hero__bg" data-phone-fill>
          <source media="(max-width: 639px)" srcSet={`${IMG}/photo-f36476412-780x975.webp 780w`} sizes="100vw" />
          <img
            src={`${IMG}/photo-f36476412-1920.webp`}
            srcSet={`${IMG}/photo-f36476412-500.webp 500w, ${IMG}/photo-f36476412-960.webp 960w, ${IMG}/photo-f36476412-1280.webp 1280w, ${IMG}/photo-f36476412-1920.webp 1920w`}
            sizes="100vw"
            width="1920"
            height="1280"
            alt="A woman pins notes to a planning board covered in sticky notes"
            style={{ "--ly-pos": "70% 40%" }}
            fetchPriority="high"
            decoding="async"
            data-source="stand-in"
            data-subject="stand-in"
          />
        </picture>
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__text">
              <h1 id="hero-h">Architecture and AI consultancy</h1>
              <p className="hero__lead">
                A one-to-one review with our engineering leads, in three areas: system design,
                LLMs and AI plans, and cloud and DevOps.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_ACTION.href}>
                  {MAIN_ACTION.label}
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="#areas">
                  See the review areas
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AREAS: the three review areas beside the illustration */}
      <section className="section" id="areas" style={{ "--hm": 2 }} aria-labelledby="areas-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="areas-h">
              Three areas we review. <span className="muted">Each one we also build.</span>
            </h2>
          </div>
          <div className="grid grid--top fill">
            <div className="span-6 stack-6">
              <ul className="rows">
                {AREAS.map((a) => (
                  <li key={a.name}>
                    <span className="rows__name">
                      <Icon name={a.icon} />
                      {a.name}
                    </span>
                    <p>{a.line}</p>
                  </li>
                ))}
              </ul>
              <p>
                <a className="link" href="/about">
                  Read about the team
                </a>
              </p>
            </div>
            <div className="frame frame--art frame--fill span-6 start-7">
              <img
                className="frame__img"
                src="/art/consultancy.webp"
                width="1800"
                height="1200"
                alt="A web app window, an API block, a database and a model block linked on one pad, with a review checklist in front, two rows ticked"
                loading="lazy"
                decoding="async"
                data-source="client"
                data-subject="product"
              />
            </div>
          </div>
        </div>
      </section>

      {/* REVIEW: word-highlight moment, how a session runs, then the tools we know */}
      <section className="section statement" id="review" data-moment="word-highlight" aria-label="How a review session runs">
        <div className="wrap">
          <p className="t-label">How a review session runs</p>
          <p className="mo-wh__text">
            You send what you have: diagrams, code or a plan in a document. Our engineering leads
            go through it with you, one to one, and we agree on <strong>what to change first</strong>.
          </p>
          <ul className="tools">
            {TOOLS.map((t) => (
              <li key={t.id}>
                <img
                  className={t.land ? "tools__ic tools__ic--land" : "tools__ic"}
                  src={`/assets/icons/${t.id}.svg`}
                  width={t.w}
                  height={t.h}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span>{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
