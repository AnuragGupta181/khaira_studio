/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other), the Marketing page on the homepage's system
  deal: hero split (the marketing illustration on the right, one float card),
        moment picture-develops in #services, nav, close and footer shared from the layout
  Job of this page: marketing for any business (ads, search ranking, content, brand design).
  Growth work for software products lives on /advertise.
  The photograph is a licensed stand-in from Wikimedia Commons (f61684225); the illustration is drawn in code
  with anidoodle (source: ../khaira-art/src/canvas-core/marketing.ts).
*/
import { MAIN_ACTION } from "@/lib/site";
import "./marketing.css";

export const metadata = {
  title: "Digital marketing services",
  description:
    "Digital marketing from Khaira Digital Solutions: ad campaigns on Meta, Instagram, LinkedIn and YouTube, search engine optimisation, video scripts and brand design.",
  alternates: { canonical: "/marketing" },
};

const IMG = "/assets/img";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const NETWORKS = ["Meta", "Instagram", "LinkedIn", "YouTube"];

const SERVICES = [
  {
    name: "Social media ads",
    line: `Campaigns on ${NETWORKS.slice(0, -1).join(", ")} and ${NETWORKS.at(-1)}, aimed at the people who buy from you.`,
  },
  {
    name: "Search engine optimisation",
    line: "Page fixes and content that help your site rank on Google for the searches your buyers make.",
  },
  {
    name: "Content and video scripts",
    line: "Your brand story, written for videos, posts and ad campaigns.",
  },
  {
    name: "Brand identity and design",
    line: "Logos, banners, brochures and the other visual assets your brand uses.",
  },
];

export default function MarketingPage() {
  return (
    <main id="top">
      {/* HERO: split, the search-and-feed illustration on the right */}
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">Digital marketing services for businesses</h1>
              <p className="hero__lead">
                We run your ads on {NETWORKS.length} networks, work on your Google ranking, write
                your video scripts and design your logo, banners and brochures.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_ACTION.href}>
                  {MAIN_ACTION.label}
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="#services">
                  See the services
                </a>
              </div>
            </div>
            <div className="hero__media hero__media--art span-6 start-7">
              <img
                src="/art/marketing.webp"
                width="1800"
                height="1200"
                alt="A search results page with the top result marked in blue, a phone showing a social post, and three rising bars"
                fetchPriority="high"
                decoding="async"
                data-source="client"
                data-subject="product"
              />
              <div className="ly-float">
                <div className="ly-float__row">
                  <span>Ad networks</span>
                  <span>{NETWORKS.length}</span>
                </div>
                <div className="ly-float__title">{NETWORKS.join(", ").replace(/, ([^,]*)$/, " and $1")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES: the four services beside one photograph that develops (picture-develops) */}
      <section className="section" id="services" style={{ "--hm": 2 }} aria-labelledby="services-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-h">
              Marketing services. <span className="muted">Ads, search, words and design.</span>
            </h2>
          </div>
          <div className="grid grid--top fill">
            <div className="span-6 stack-6">
              <ul className="rows">
                {SERVICES.map((s) => (
                  <li key={s.name}>
                    <span className="rows__name">{s.name}</span>
                    <p>{s.line}</p>
                  </li>
                ))}
              </ul>
              <p>
                <a className="link" href="/advertise">
                  See growth for software products
                </a>
              </p>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <img
                src={`${IMG}/photo-f61684225.webp`}
                srcSet={`${IMG}/photo-f61684225-500.webp 500w, ${IMG}/photo-f61684225-960.webp 960w, ${IMG}/photo-f61684225.webp 1280w`}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="853"
                alt="A laptop open on a tidy desk by a window"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
