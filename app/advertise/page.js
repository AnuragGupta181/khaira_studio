/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other), the Advertise page on the homepage's system
  deal: hero split (a photograph on the right, one float card), moment pinned-chapters in #growth,
        nav, close and footer shared from the layout
  Job of this page: growth work for software products (demos and docs, B2B campaigns, technical content).
  Marketing for any other business lives on /marketing.
  Photographs are licensed stand-ins from Wikimedia Commons (f102159114, f200926909, f62049414);
  the product screen is the company's own CityWeaver.
*/
import { MAIN_ACTION } from "@/lib/site";
import "./advertise.css";

export const metadata = {
  title: "Growth marketing for software products",
  description:
    "Growth marketing for SaaS and developer tools from Khaira Digital Solutions: product demos and onboarding docs, B2B campaigns, and engineering blogs and documentation.",
  alternates: { canonical: "/advertise" },
};

const IMG = "/assets/img";
const srcSet = (id) => `${IMG}/${id}-500.webp 500w, ${IMG}/${id}-960.webp 960w, ${IMG}/${id}.webp 1280w`;

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const STEPS = [
  {
    title: "Product demos and onboarding docs",
    line: "Walkthroughs of your interface for new users, and onboarding docs that take a developer to a first result.",
    src: "/products/cityweaver-1.webp",
    w: 1280,
    h: 642,
    alt: "The CityWeaver home screen, one of our own products, with a Report an issue button",
    screen: true,
  },
  {
    title: "Campaigns for B2B buyers",
    line: "Digital campaigns aimed at the people who choose software for their company.",
    img: "photo-f200926909",
    alt: "A woman on a video call at her laptop, a printed page in her hand",
  },
  {
    title: "Engineering blogs and documentation",
    line: "Technical articles and product docs written by engineers, for the searches developers make.",
    img: "photo-f62049414",
    alt: "Lines of colour-highlighted source code on a monitor",
  },
];

export default function AdvertisePage() {
  return (
    <main id="top">
      {/* HERO: split, a developer's laptop on the right */}
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">Growth marketing for software products</h1>
              <p className="hero__lead">
                Three services for SaaS and developer tool makers: product demos, campaigns for B2B
                buyers, and engineering blogs and docs.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={MAIN_ACTION.href}>
                  {MAIN_ACTION.label}
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="#growth">
                  See the three services
                </a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <img
                src={`${IMG}/photo-f102159114.webp`}
                srcSet={srcSet("photo-f102159114")}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="853"
                alt="A laptop with code open in an editor, seen close up"
                style={{ "--ly-pos": "40% 50%" }}
                fetchPriority="high"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
              <div className="ly-float">
                <div className="ly-float__row">
                  <span>Made for</span>
                  <span>Software</span>
                </div>
                <div className="ly-float__title">SaaS and developer tools</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH: pinned-chapters, the three services, one picture each */}
      <section className="section" id="growth" style={{ "--h": 2 }} data-moment="pinned-chapters" aria-labelledby="growth-h">
        <div className="wrap mo-pc__grid">
          <div className="mo-pc__text">
            <h2 id="growth-h">Three ways we grow a software product</h2>
            <ol className="mo-pc__steps">
              {STEPS.map((s) => (
                <li className="mo-pc__step" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                  <figure className={s.screen ? "mo-pc__visual mo-pc__visual--screen" : "mo-pc__visual"}>
                    {s.screen ? (
                      <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" data-source="client" data-subject="product" />
                    ) : (
                      <img
                        src={`${IMG}/${s.img}.webp`}
                        srcSet={srcSet(s.img)}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        width="1280"
                        height="853"
                        alt={s.alt}
                        loading="lazy"
                        decoding="async"
                        data-source="stand-in"
                        data-subject="stand-in"
                      />
                    )}
                  </figure>
                </li>
              ))}
            </ol>
            <p>
              <a className="link" href="/marketing">
                See marketing for other businesses
              </a>
            </p>
          </div>
          <div className="mo-pc__visuals frame"></div>
        </div>
      </section>
    </main>
  );
}
