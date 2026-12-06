/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other), the Pricing page on the homepage's system
  deal: hero film (one rounded frame holding a still photograph, the words in a solid inverse box; there is
        no film, so no play control), moment photo-chapters in #packages, nav, close and footer shared from the layout
  No prices are given in the brief: every package says "Price on request".
  Photographs are licensed stand-ins from Wikimedia Commons (f62049414, f36476412, f102159114, f200926909).
*/
import { MAIN_ACTION } from "@/lib/site";
import "./pricing.css";

export const metadata = {
  title: "Engineering packages and pricing",
  description:
    "Khaira Digital Solutions' engineering packages: a 4-week MVP sprint, an AI stack package and custom work for enterprise teams. Each is priced on request for your project.",
  alternates: { canonical: "/business/pricing" },
};

const IMG = "/assets/img";
const srcSet = (id) => `${IMG}/${id}-500.webp 500w, ${IMG}/${id}-960.webp 960w, ${IMG}/${id}.webp 1280w`;
const PRICE = "Price on request";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const PACKAGES = [
  {
    title: "MVP sprint, 4 weeks",
    line: "A launch-ready web or mobile app MVP, built end to end, from the first screen to the database.",
    img: "photo-f36476412",
    alt: "A woman pins notes to a planning board covered in sticky notes",
  },
  {
    title: "AI stack package",
    line: "LLM fine-tuning, RAG pipelines, web scraping clusters and deployment to your cloud with CI/CD.",
    img: "photo-f102159114",
    alt: "A laptop with code open in an editor, seen close up",
  },
  {
    title: "Enterprise engineering",
    line: "A retainer for custom engineering, including multi-region Kubernetes deployments on your cloud.",
    img: "photo-f200926909",
    alt: "A woman on a video call at her laptop, a printed page in her hand",
  },
];

export default function PricingPage() {
  return (
    <main id="top">
      {/* HERO: a cinema frame with a still photograph, the words in a solid box at its foot */}
      <section className="hero hero--film" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__in">
            <div className="hero__media hero__fill">
              <img
                src={`${IMG}/photo-f62049414.webp`}
                srcSet={srcSet("photo-f62049414")}
                sizes="(max-width: 1023px) 100vw, 1280px"
                width="1280"
                height="853"
                alt="Lines of colour-highlighted source code on a monitor"
                style={{ "--ly-pos": "60% 50%" }}
                fetchPriority="high"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
              <div className="hero__over">
                <div>
                  <h1 id="hero-h">Engineering packages and pricing</h1>
                  <p className="hero__lead">
                    A 4-week MVP sprint, an AI stack package and custom work for enterprise teams.
                    Each is priced for your project.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href={MAIN_ACTION.href}>
                      {MAIN_ACTION.label}
                      <Arrow />
                    </a>
                    <a className="btn btn--secondary" href="#packages">
                      See the packages
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES: photo-chapters moment, one package per chapter */}
      <section className="section" id="packages" data-moment="photo-chapters" aria-labelledby="packages-h">
        <div className="wrap mo-ph">
          <div className="mo-ph__head">
            <h2 id="packages-h">Three engineering packages</h2>
            <p>Every package is quoted once we know the scope. Request a proposal and we reply by email.</p>
          </div>
          <ol className="mo-ph__list">
            {PACKAGES.map((p) => (
              <li className="mo-ph__ch" key={p.title}>
                <figure className="mo-ph__pic">
                  <img
                    src={`${IMG}/${p.img}.webp`}
                    srcSet={srcSet(p.img)}
                    sizes="(max-width: 639px) 188vw, 100vw"
                    alt={p.alt}
                    width="1280"
                    height="853"
                    decoding="async"
                    data-source="stand-in"
                    data-subject="stand-in"
                  />
                </figure>
                <h3>{p.title}</h3>
                <p>
                  {p.line} <strong className="price">{PRICE}.</strong>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
