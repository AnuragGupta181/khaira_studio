/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other), the Projects page on the homepage's system
  deal: hero film (the projects illustration in the cinema frame, the words in the inverse box, no play
        control: there is no film), moment photo-chapters in #products (one chapter per product, its
        first screen), nav, close and footer shared from the layout
  Product screens are the client's own (public/products). The illustration is drawn in code with
  anidoodle (source: ../khaira-art). Tool icons are the tools' own marks in public/assets/icons.
*/
import { MAIN_ACTION, PRODUCTS } from "@/lib/site";
import ProductCarousel from "../components/ProductCarousel";
import "./projects.css";

export const metadata = {
  title: "Projects: platforms for cities, schools and shops",
  description:
    "CityWeaver, Write Here and GroLo: three web and mobile platforms Khaira Digital Solutions designed, built and runs, with their real screens and stacks.",
  alternates: { canonical: "/projects" },
};

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

// Public links: Write Here has none, so it gets no link on this page.
const LINKS = {
  CityWeaver: "https://cityweaver.in/",
  GroLo: "https://haat-store-omega.vercel.app/",
};

// What each product holds and what it runs on, read from its screens and lib/site.js.
const BUILDS = {
  CityWeaver: {
    parts: "Issue reports, a city feed, a job board and community groups",
    stack: [
      { name: "Next.js", icon: "nextjs" },
      { name: "GIS" },
      { name: "Node.js", icon: "nodejs" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "Azure", icon: "azure" },
    ],
  },
  "Write Here": {
    parts: "Virtual classrooms, course admin, a shared whiteboard and career paths",
    stack: [
      { name: "React", icon: "react" },
      { name: "WebSockets" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Cloud hosting" },
    ],
  },
  GroLo: {
    parts: "A web store, a mobile app, a vendor portal and delivery riders",
    stack: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React Native", icon: "react" },
      { name: "Node.js", icon: "nodejs" },
      { name: "PostgreSQL", icon: "postgres" },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <main id="top">
      {/* HERO: film frame holding the projects illustration, the words in the inverse box at its lower left */}
      <section className="hero hero--film" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__in">
            <div className="hero__media hero__fill hero__media--art">
              <img
                src="/art/projects.webp"
                width="1800"
                height="1200"
                alt="A desktop screen, a phone and a dark map panel standing on one pad, each showing a product's interface"
                fetchPriority="high"
                decoding="async"
                data-source="client"
                data-subject="product"
              />
              <div className="hero__over">
                <div>
                  <h1 id="hero-h">Platforms for cities, schools and shops</h1>
                  <p className="hero__lead">
                    CityWeaver, Write Here and GroLo: three web and mobile
                    products we designed, built and still run.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href={MAIN_ACTION.href}>
                      {MAIN_ACTION.label}
                      <Arrow />
                    </a>
                    <a className="btn btn--secondary" href="#products">
                      See the products
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS: photo-chapters moment, one chapter per product on its first screen */}
      <section
        className="section"
        id="products"
        data-moment="photo-chapters"
        aria-labelledby="products-h"
      >
        <div className="wrap mo-ph">
          <div className="mo-ph__head">
            <h2 id="products-h">Our products, one at a time</h2>
            <p>We designed each one, wrote its code and keep it running in production.</p>
          </div>
          <ol className="mo-ph__list">
            {PRODUCTS.map((p) => (
              <li className="mo-ph__ch" key={p.name}>
                <figure className="mo-ph__pic">
                  <img
                    src={p.screens[0].src}
                    alt={p.screens[0].alt}
                    width="1280"
                    height="720"
                    decoding="async"
                    data-source="client"
                    data-subject="product"
                  />
                </figure>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SCREENS: the other screens of each product in its carousel, with its public link */}
      <section
        className="section ground-surface"
        id="screens"
        style={{ "--hm": 2 }}
        aria-labelledby="screens-h"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="screens-h">
              More screens. <span className="muted">From the products as they run today.</span>
            </h2>
          </div>
          <div className="grid fill">
            {PRODUCTS.map((p) => (
              <article className="card card--row card--open span-4" key={p.name}>
                <ProductCarousel name={p.name} screens={p.screens.slice(1)} />
                <h3>{p.name}</h3>
                {LINKS[p.name] ? (
                  <p>
                    <a className="link" href={LINKS[p.name]} rel="noopener">
                      Visit {p.name}
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STACK: what each product runs on, the real tool marks beside each name */}
      <section className="section" id="stack" style={{ "--hm": 2 }} aria-labelledby="stack-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stack-h">The stack behind each product</h2>
            <p>The same tools we use on client work, from the database to the app store.</p>
          </div>
          <ul className="stack fill">
            {PRODUCTS.map((p) => (
              <li className="stack__row grid" key={p.name}>
                <h3 className="t-card span-3">{p.name}</h3>
                <p className="span-4">{BUILDS[p.name].parts}.</p>
                <ul className="stack__tools span-5 start-8" aria-label={`${p.name} stack`}>
                  {BUILDS[p.name].stack.map((t) => (
                    <li key={t.name}>
                      {t.icon ? (
                        <img
                          src={`/assets/icons/${t.icon}.svg`}
                          width="24"
                          height="24"
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      ) : null}
                      {t.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="stack__more">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load, so the kit scripts bind on the homepage */}
            <a className="link" href="/#engineering">
              See our engineering services
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
