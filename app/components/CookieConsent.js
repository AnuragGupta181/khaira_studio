"use client";

// Cookie banner for Google Tag Manager. The default (denied) is set by a
// script in app/layout.js before GTM loads; this component asks once, stores
// the answer in localStorage and tells GTM through Consent Mode.
import { useEffect, useState } from "react";
import "./cookie.css";

const KEY = "kds-cookie-consent";

// GTM only reads gtag-style commands, which are pushed as an arguments object.
function gtag() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

function update(granted) {
  gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (!saved) setOpen(true);
  }, []);

  function choose(granted) {
    try { localStorage.setItem(KEY, granted ? "granted" : "denied"); } catch {}
    update(granted);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <section className="cookie" role="dialog" aria-labelledby="cookie-title" aria-live="polite">
      <div>
        <p className="cookie__title" id="cookie-title">Cookies</p>
        <p className="cookie__text">
          We use analytics cookies to see which pages help visitors. They stay off until you accept.{" "}
          <a href="/legal/cookie-policy">Read the cookie policy</a>.
        </p>
      </div>
      <div className="cookie__row">
        <button type="button" className="btn btn--primary btn--sm" onClick={() => choose(true)}>Accept</button>
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => choose(false)}>Reject</button>
      </div>
    </section>
  );
}
