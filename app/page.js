/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other)
  deal: hero photo, nav nav-mega, close close-type, footer footer-dark, rhythm surface-pairs,
        buttons arrow, mark arc, palette brand (white, navy ink, blue accent), type schibsted
  moments: word-highlight in #approach, photo-chapters in #process
  Every photograph except the product screens is a licensed stand-in from Wikimedia Commons.
*/
import {
  AI_SERVICES,
  COMPANY,
  ENGINEERING_SERVICES,
  FAQ,
  MAIN_ACTION,
  PROCESS,
  PRODUCTS,
} from "@/lib/site";
import "./home.css";

export const metadata = {
  title: {
    absolute: "Khaira Studio: AI and software engineering studio in Noida",
  },
  alternates: { canonical: "/" },
};

const IMG = "/assets/img";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

// srcset for a photograph fetched by the kit (500, 960 and 1280 wide files).
const srcSet = (id) =>
  `${IMG}/${id}-500.webp 500w, ${IMG}/${id}-960.webp 960w, ${IMG}/${id}.webp 1280w`;

export default function Home() {
  return (
    <main id="top">
      {/* HERO: full-bleed photograph, the words in a solid box on its calm left side */}
      <section
        className="hero hero--photo"
        data-enter
        data-calm="left"
        aria-labelledby="hero-h"
      >
        <picture className="hero__bg" data-phone-fill>
          <source
            media="(max-width: 639px)"
            srcSet={`${IMG}/photo-f17445617-780x975.webp 780w`}
            sizes="100vw"
          />
          <img
            src={`${IMG}/photo-f17445617.webp`}
            srcSet={`${IMG}/photo-f17445617-500.webp 500w, ${IMG}/photo-f17445617-960.webp 960w, ${IMG}/photo-f17445617-1280.webp 1280w, ${IMG}/photo-f17445617.webp 1920w`}
            sizes="100vw"
            width="1920"
            height="1272"
            alt="An aisle between rows of dark server racks with status lights"
            fetchPriority="high"
            decoding="async"
            data-source="stand-in"
            data-subject="stand-in"
          />
        </picture>
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__text">
              <h1 id="hero-h">AI engineering studio in Noida</h1>
              <p className="hero__lead">
                We fine-tune open-source models like Llama and Mistral on your
                data, build RAG search and AI agents, and ship the web, mobile
                and cloud software around them.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#proposal">
                  {MAIN_ACTION.label}
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="#ai">
                  See AI services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI SERVICES: services-list beside one photograph */}
      <section
        className="section"
        id="ai"
        style={{ "--hm": 2 }}
        aria-labelledby="ai-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="ai-h">
              AI services. <span className="muted">From model to agent.</span>
            </h2>
          </div>
          <div className="grid grid--top fill">
            <div className="span-6 stack-6">
              <ul className="rows">
                {AI_SERVICES.map((s) => (
                  <li key={s.name}>
                    <span className="rows__name">{s.name}</span>
                    <p>{s.line}</p>
                  </li>
                ))}
              </ul>
              <p>
                <a className="link" href="#process">
                  See how a project runs
                </a>
              </p>
            </div>
            <div className="frame frame--photo frame--fill span-6 start-7">
              <img
                className="frame__img"
                src={`${IMG}/photo-f41243545.webp`}
                srcSet={srcSet("photo-f41243545")}
                sizes="(max-width: 639px) 320vw, (max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="859"
                alt="A large processor chip with memory stacks beside it, seen up close"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT: word-highlight moment */}
      <section
        className="section statement"
        id="approach"
        data-moment="word-highlight"
        aria-label="Our approach to AI"
      >
        <div className="wrap">
          <p className="t-label">Our approach to AI</p>
          <p className="mo-wh__text">
            A model is one part of a product. We build the model, the data
            pipeline, the interface and the cloud it runs on as one team, so the
            system that passes the pilot is ready for{" "}
            <strong>real users</strong>.
          </p>
        </div>
      </section>

      {/* ENGINEERING: services-list beside one photograph, mirrored from the AI section */}
      <section
        className="section"
        id="engineering"
        style={{ "--hm": 2 }}
        aria-labelledby="eng-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="eng-h">
              Software engineering services.{" "}
              <span className="muted">The product around the model.</span>
            </h2>
          </div>
          <div className="grid grid--top fill">
            <ul className="rows span-6">
              {ENGINEERING_SERVICES.map((s) => (
                <li key={s.name}>
                  <span className="rows__name">{s.name}</span>
                  <p>{s.line}</p>
                </li>
              ))}
            </ul>
            <div className="frame frame--photo frame--fill span-6 start-7">
              <img
                className="frame__img"
                src={`${IMG}/photo-f62049414.webp`}
                srcSet={srcSet("photo-f62049414")}
                sizes="(max-width: 639px) 320vw, (max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="853"
                alt="Lines of colour-highlighted source code on a monitor"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS: the two platforms, their real screens */}
      <section
        className="section ground-surface"
        id="products"
        style={{ "--hm": 2 }}
        aria-labelledby="products-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="products-h">
              Our products.{" "}
              <span className="muted">
                Two platforms we designed, built and run.
              </span>
            </h2>
          </div>
          <div className="grid fill">
            {PRODUCTS.map((p) => (
              <article
                className="card card--row card--open span-6"
                key={p.name}
              >
                <div className="panel">
                  <img
                    className="frame__img"
                    src={p.image}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    decoding="async"
                    data-source="client"
                    data-subject="product"
                  />
                </div>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
                <p className="t-small muted">{p.stack}</p>
                <p>
                  <a
                    className="link"
                    href={p.link.href}
                    {...(p.link.href.startsWith("http")
                      ? { rel: "noopener" }
                      : {})}
                  >
                    {p.link.label}
                  </a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS: photo-chapters moment, Concept to Code in four stages */}
      <section
        className="section"
        id="process"
        data-moment="photo-chapters"
        aria-labelledby="process-h"
      >
        <div className="wrap mo-ph">
          <div className="mo-ph__head">
            <h2 id="process-h">Our project process, from concept to code</h2>
            <p>
              Our Concept to Code process takes an idea to production software
              in four stages.
            </p>
          </div>
          <ol className="mo-ph__list">
            {PROCESS.map((c) => (
              <li className="mo-ph__ch" key={c.title}>
                <figure className="mo-ph__pic">
                  <img
                    src={`${IMG}/${c.img}.webp`}
                    srcSet={srcSet(c.img)}
                    sizes="(max-width: 639px) 188vw, 100vw"
                    alt={c.alt}
                    width="1280"
                    height="853"
                    decoding="async"
                    data-source="stand-in"
                    data-subject="stand-in"
                  />
                </figure>
                <h3>{c.title}</h3>
                <p>{c.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ: split, every answer open */}
      <section
        className="section"
        id="questions"
        style={{ "--hm": 2 }}
        aria-labelledby="faq-h"
      >
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-5 stack-4">
              <h2 id="faq-h">Questions</h2>
              <p className="muted">
                What companies ask before they start a project with us.
              </p>
              <p>
                <a className="link" href="/contact">
                  Contact the team
                </a>
              </p>
            </div>
            <div className="faq span-6 start-7">
              {FAQ.map((f) => (
                <div className="faq__item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROPOSAL: the enquiry form */}
      <section
        className="section"
        id="proposal"
        style={{ "--hm": 2 }}
        aria-labelledby="proposal-h"
      >
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-5 stack-4">
              <h2 id="proposal-h">Contact us about your project</h2>
              <p>
                Describe the problem, the data you have and when you need it. We
                reply by email with questions or a first plan.
              </p>
              <address className="visit__address">
                {COMPANY.district}
                <br />
                {COMPANY.region}
              </address>
              <p>
                <a
                  className="link"
                  href="https://www.openstreetmap.org/search?query=Sector%20120%20Noida"
                  rel="noopener"
                >
                  See the area
                </a>
              </p>
              <div className="frame frame--photo">
                <img
                  className="frame__img"
                  src={`${IMG}/photo-f61684225.webp`}
                  srcSet={srcSet("photo-f61684225")}
                  sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 42vw"
                  width="1280"
                  height="853"
                  alt="A laptop and a desktop monitor on a tidy wooden desk by a window"
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="stand-in"
                />
              </div>
            </div>
            <div className="card span-6 start-7">
              <form
                className="form"
                action={`mailto:${COMPANY.email}`}
                method="post"
                encType="text/plain"
                data-endpoint=""
                noValidate
              >
                <div className="field">
                  <label htmlFor="f-name">Name</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-describedby="f-name-err"
                  />
                  <p className="field__error" id="f-name-err" hidden>
                    Write your name.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="f-email">Work email</label>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    aria-describedby="f-email-err"
                  />
                  <p className="field__error" id="f-email-err" hidden>
                    Write an email address with an @, like name@company.com.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="f-company">Company</label>
                  <input
                    id="f-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    aria-describedby="f-company-err"
                  />
                  <p className="field__error" id="f-company-err" hidden>
                    Write your company name.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="f-service">Service</label>
                  <select
                    id="f-service"
                    name="service"
                    required
                    aria-describedby="f-service-err"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    <option>AI services</option>
                    <option>Software engineering</option>
                    <option>CityWeaver or Write Here</option>
                    <option>Not sure yet</option>
                  </select>
                  <p className="field__error" id="f-service-err" hidden>
                    Choose the service closest to your project.
                  </p>
                </div>
                <div className="field field--full">
                  <label htmlFor="f-brief">Project details</label>
                  <textarea
                    id="f-brief"
                    name="details"
                    required
                    aria-describedby="f-brief-err"
                  ></textarea>
                  <p className="field__error" id="f-brief-err" hidden>
                    Write a few lines about the project.
                  </p>
                </div>
                <div className="btn-row">
                  <button className="btn btn--primary" type="submit">
                    {MAIN_ACTION.label}
                  </button>
                </div>
                <p className="form__status" role="status" data-form-status></p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
