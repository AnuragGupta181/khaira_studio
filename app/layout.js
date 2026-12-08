import { Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import CookieConsent from "./components/CookieConsent";
import { AI_SERVICES, COMPANY, ENGINEERING_SERVICES, MAIN_ACTION, PRODUCTS, SITE_URL, GTM_ID } from "@/lib/site";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Khaira Digital Solution: AI and software for real users",
    template: "%s | Khaira Digital Solution",
  },
  description:
    "Khaira Digital Solution fine-tunes open-source LLMs, builds RAG search and AI agents, and ships web, mobile and cloud software as a remote team.",
  applicationName: "Khaira Digital Solution",
  authors: [{ name: COMPANY.legalName, url: SITE_URL }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Khaira Digital Solution",
    title: "Khaira Digital Solution: AI and software for real users",
    description:
      "LLM fine-tuning, RAG search, AI agents and the web, mobile and cloud software around them. Builders of CityWeaver and Write Here.",
    images: [{ url: "/share.jpg", width: 1440, height: 900, alt: "Khaira Digital Solution, AI and software built for real users" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khaira Digital Solution: AI and software for real users",
    description: "LLM fine-tuning, RAG search, AI agents, and web, mobile and cloud engineering.",
    images: ["/share.jpg"],
  },
  other: {
    "site-kind": "other",
    "page-type": "service",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

// Structured data for search engines: the company, where it is, and what it offers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY.legalName,
      alternateName: COMPANY.brand,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/khaira-logo-512.png`,
      image: `${SITE_URL}/share.jpg`,
      email: COMPANY.email,
      description:
        "AI and software engineering team: LLM fine-tuning, RAG search, AI agents, ML, workflow automation, fullstack, mobile, cloud and data engineering.",
      address: { "@type": "PostalAddress", ...COMPANY.postal },
      areaServed: "IN",
      knowsAbout: ["Large language models", "Retrieval-augmented generation", "AI agents", "Machine learning", "Cloud computing", "Web development"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI and software engineering services",
        itemListElement: [...AI_SERVICES, ...ENGINEERING_SERVICES].map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.line },
        })),
      },
    },
    ...PRODUCTS.map((p) => ({
      "@type": "SoftwareApplication",
      name: p.name,
      description: p.line,
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      creator: { "@id": `${SITE_URL}/#organization` },
      ...(p.link.href.startsWith("http") ? { url: p.link.href } : {}),
    })),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: COMPANY.brand,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

// Page palette and type, as the kit's start.mjs printed it for the brand colours.
// html:root outranks the shadcn :root tokens in globals.css.
const PALETTE = `html:root{
  --p-bg:#ffffff;--p-surface:#f3f5f9;--p-ink:#0b1f3a;--p-muted:#5e6d81;
  --p-accent:#1d4ed8;--p-accent-ink:#ffffff;--p-action:#1d4ed8;--p-action-ink:#ffffff;
  --p-inv-bg:#0b1f3a;--p-inv-surface:#192c47;--p-inv-ink:#ffffff;--p-inv-muted:#99a3b0;
  --p-inv-accent:#ffffff;--p-inv-accent-ink:#0b1f3a;--p-inv-action:#ffffff;--p-inv-action-ink:#0b1f3a;
  --font-display:var(--font-schibsted),system-ui,sans-serif;
  --font-text:var(--font-schibsted),system-ui,sans-serif;
  --display-weight:400;--display-tracking:-0.035em;--display-tracking-xl:-0.042em;--ly-scale:0.98;
}`;

// The hero waits for motion.js before its words fade in; 700 ms is the fallback.
const BOOT = `document.documentElement.classList.add('m-enter','mo-js');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);`;

// Consent Mode: analytics stays denied until the visitor accepts (saved in localStorage).
const CONSENT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});try{if(localStorage.getItem('kds-cookie-consent')==='granted')gtag('consent','update',{analytics_storage:'granted'})}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-type="service"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
      className={schibsted.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT }} />
        {/* The design kit is plain CSS in public/assets, layered by kit.css. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/kit.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <Script src="/assets/backgrounds/backgrounds.js" strategy="beforeInteractive" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* Google Tag Manager: GA4 and other tags are set up inside the GTM container. */}
      <GoogleTagManager gtmId={GTM_ID} />
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <SiteHeader />
        {children}
        <SiteFooter />
        <CookieConsent />
        {/* Phone action bar: system.js shows it once the hero's button has scrolled away. */}
        <nav className="actionbar" aria-label="Quick actions">
          <a className="btn btn--primary" href={MAIN_ACTION.href}>{MAIN_ACTION.label}</a>
        </nav>
        <Script src="/assets/system.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/layout/layout.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
