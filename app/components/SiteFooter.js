/* eslint-disable @next/next/no-html-link-for-pages -- full page loads on purpose: the kit scripts bind on load */
// Last screen of every page: the closing call to action (close-type) above the dark directory (footer-dark).
import { COMPANY, FOOTER_COLUMNS, MAIN_ACTION } from "@/lib/site";
import BrandMark from "@/app/components/BrandMark";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const isExternal = (href) => href.startsWith("http");

export default function SiteFooter() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Plan your AI or software project with us</h2>
            <p>Tell us the problem you want solved. We reply by email with questions or a first plan.</p>
          </div>
          <a className="btn btn--primary btn--xl" href={MAIN_ACTION.href}>
            {MAIN_ACTION.label}
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/#top">
                <BrandMark />
                <span className="brand-name">Khaira Digital Solutions <span className="brand-name__suffix">Private Limited</span></span>
              </a>
              <p className="footer__lede">
                AI and software engineering. A remote team, working with clients anywhere.
              </p>
            </div>
            {FOOTER_COLUMNS.map((col) => (
              <div className="span-2 footer__col" key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} {...(isExternal(l.href) ? { rel: "noopener" } : {})}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span className="footer__fine">
              <span className="footer__copy">&copy; 2026 {COMPANY.legalName}</span>
              <span className="footer__links">
                <a href="/legal/privacy-policy">Privacy</a>
                <a href="/legal/terms-of-service">Terms</a>
                <a href="/legal/cookie-policy">Cookies</a>
                <a href="/legal/refund-policy">Refunds</a>
              </span>
            </span>
            <div className="socials"></div>
            <a className="credits" href="/credits">Photographs via Wikimedia Commons. Icons by Icons8. Product names and logos are trademarks of their owners</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
