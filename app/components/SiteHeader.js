/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element -- full page loads on purpose: the kit scripts bind on load */
// Fixed site header built on the design kit's nav-mega markup.
// Plain <a> links on purpose: the kit's scripts (system.js, motion.js) bind on page load,
// so every jump to the homepage is a full load.
import { MAIN_ACTION } from "@/lib/site";
import BrandMark from "@/app/components/BrandMark";

const Chevron = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AI_LINKS = [
  ["LLM fine-tuning", "Llama and Mistral on your data"],
  ["RAG knowledge search", "Answers from your own files"],
  ["AI agents", "Act inside your tools"],
  ["Agentic chatbots", "Chat that gets work done"],
  ["AI guardrails", "Safe, logged AI answers"],
];

const ENGINEERING_LINKS = [
  ["Fullstack products", "Web and SaaS applications"],
  ["Mobile apps", "iOS and Android, one codebase"],
  ["Cloud and DevOps", "AWS, Azure, Google Cloud"],
  ["Web scraping and data", "Clean, structured data"],
];

export default function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="/#top">
          <BrandMark />
          <span className="brand-name">Khaira Digital Solutions <span className="brand-name__suffix">Private Limited</span></span>
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/#ai">Services <Chevron /></a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">AI services</p>
                  {AI_LINKS.map(([name, line]) => (
                    <a key={name} href="/#ai">{name}<span>{line}</span></a>
                  ))}
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Engineering</p>
                  {ENGINEERING_LINKS.map(([name, line]) => (
                    <a key={name} href="/#engineering">{name}<span>{line}</span></a>
                  ))}
                </div>
                <a className="menu-card span-3 start-10" href="/#products">
                  <div className="panel">
                    <img className="frame__img" src="/products/cityweaver-1.webp" alt="CityWeaver home screen" width="1280" height="642" />
                  </div>
                  <span className="t-card">CityWeaver</span>
                  <span className="t-small muted">Civic platform we built and run</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/#products">Products</a></div>
          <div className="nav__item"><a className="nav__link" href="/#process">Process</a></div>
          <div className="nav__item"><a className="nav__link" href="/#questions">Questions</a></div>
          <div className="nav__item"><a className="nav__link" href="/about">About</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={MAIN_ACTION.href}>{MAIN_ACTION.label}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
