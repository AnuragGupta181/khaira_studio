/* eslint-disable @next/next/no-img-element -- the design kit sizes and swaps plain <img> elements itself */
/*
  type: service (site-kind other), the Contact page on the homepage's system
  deal: hero film (a still photograph in the cinema frame, no film and so no play control),
        moment pinned-chapters in #steps, rhythm surface-pairs (#questions on the surface ground),
        nav, close and footer shared from the layout
  Photographs are licensed stand-ins from Wikimedia Commons; the illustrations are drawn in code with
  anidoodle (source: ../khaira-art). The form is the kit's form recipe, run by system.js.
*/
import { COMPANY, FAQ, MAIN_ACTION, PRODUCTS } from "@/lib/site";
import "./contact.css";

export const metadata = {
  title: "Contact Khaira Digital Solutions",
  description:
    "Send Khaira Digital Solutions a brief for an AI model, an app or a cloud project. We work remotely with teams anywhere and reply by email with questions or a first plan.",
  alternates: { canonical: "/contact" },
};

const IMG = "/assets/img";

const srcSet = (id) =>
  `${IMG}/${id}-500.webp 500w, ${IMG}/${id}-960.webp 960w, ${IMG}/${id}.webp 1280w`;

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

// What happens after the form is sent, from the company's own process.
const STEPS = [
  {
    title: "Email reply with questions or a plan",
    line: "We read the brief and write back with questions or a first plan. A video call follows if it helps.",
    img: "photo-f200926909",
    alt: "A woman on a video call at her laptop, working from home with notes in hand",
  },
  {
    title: "Scope and timeline in a written plan",
    line: "Users, data and the result you need first, then scope, stack and timeline, before any code.",
    img: "photo-f36476412",
    alt: "A person pinning notes to a planning board during a workshop",
  },
  {
    title: "A clickable prototype, then the software",
    line: "A clickable prototype first, then the production code: interface, APIs, models and data pipelines.",
    img: "photo-f62049414",
    alt: "Lines of colour-highlighted source code on a monitor",
  },
];

// The FAQ minus the "how do we start" answer: on this page the form itself answers it.
const QUESTIONS = FAQ.filter((f) => f.q.startsWith("How do we start") === false);

export default function ContactPage() {
  return (
    <main id="top">
      {/* HERO: cinema frame holding one still photograph, the words in a solid box at its lower left */}
      <section className="hero hero--film" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__in">
            <div className="hero__media hero__fill">
              <img
                src={`${IMG}/photo-f102159114.webp`}
                srcSet={srcSet("photo-f102159114")}
                sizes="(max-width: 639px) 300vw, (max-width: 1023px) 170vw, 1280px"
                width="1280"
                height="853"
                alt="A laptop on a desk with code open in an editor"
                style={{ "--ly-pos": "50% 40%", "--ly-pos-phone": "78% 50%" }}
                fetchPriority="high"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
              />
              <div className="hero__over">
                <div>
                  <h1 id="hero-h">Contact our remote AI and software team</h1>
                  <p className="hero__lead">
                    Send one brief about your model, app or cloud project. The team
                    behind {PRODUCTS.length} platforms of its own replies by email.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href="#proposal">
                      {MAIN_ACTION.label}
                      <Arrow />
                    </a>
                    <a className="btn btn--secondary" href="#steps">
                      See the next steps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROPOSAL: the enquiry form, the homepage's recipe */}
      <section className="section" id="proposal" style={{ "--hm": 2 }} aria-labelledby="proposal-h">
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-5 stack-4">
              <h2 id="proposal-h">Send us your project brief</h2>
              <p>
                Describe the problem, the data you have and when you need it. We
                work remotely with teams anywhere and reply by email with
                questions or a first plan.
              </p>
              <p className="contact-line">
                <img className="ic ic-24" src="/icons/email.png" width="24" height="24" alt="" />
                <a className="link" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </p>
              <img
                className="art"
                src="/art/contact.webp"
                width="1800"
                height="1200"
                alt="A letterbox with an envelope going into its slot and its blue flag raised"
                loading="lazy"
                decoding="async"
              />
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

      {/* STEPS: pinned-chapters moment, what happens after the form is sent */}
      <section
        className="section"
        id="steps"
        style={{ "--h": 2 }}
        data-moment="pinned-chapters"
        aria-labelledby="steps-h"
      >
        <div className="wrap mo-pc__grid">
          <div className="mo-pc__text">
            <h2 id="steps-h">What happens after you send it</h2>
            <ol className="mo-pc__steps">
              {STEPS.map((s) => (
                <li className="mo-pc__step" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                  <figure className="mo-pc__visual">
                    <img
                      src={`${IMG}/${s.img}.webp`}
                      srcSet={srcSet(s.img)}
                      sizes="(max-width: 639px) 100vw, 50vw"
                      width="1280"
                      height="853"
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      data-source="stand-in"
                      data-subject="stand-in"
                    />
                  </figure>
                </li>
              ))}
            </ol>
            <p>
              <a className="link" href="#proposal">
                Send your brief
              </a>
            </p>
          </div>
          <div className="mo-pc__visuals frame"></div>
        </div>
      </section>

      {/* QUESTIONS: split, every answer open, on the surface ground */}
      <section
        className="section ground-surface"
        id="questions"
        style={{ "--hm": 2 }}
        aria-labelledby="faq-h"
      >
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-5 stack-4">
              <h2 id="faq-h">Questions before you write</h2>
              <p className="muted">What companies ask before they start a project with us.</p>
              <img
                className="art"
                src="/art/questions.webp"
                width="1600"
                height="1200"
                alt="Two speech panels, a question at the back and a blue answer in front"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="faq span-6 start-7">
              {QUESTIONS.map((f) => (
                <div className="faq__item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
