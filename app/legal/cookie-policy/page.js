import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Cookie policy',
  description:
    'How Khaira Digital Solutions Private Limited uses cookies and browser tracking on this website, and how to turn them off.',
  alternates: { canonical: '/legal/cookie-policy' },
};

const sections = [
  {
    id: 'what-are-cookies',
    heading: '1. What are cookies?',
    content: (
      <p>
        Cookies are small text files stored on your computer or mobile device when you visit our website. They help us enhance website performance, remember user preferences, analyze traffic trends, and optimize digital ad campaigns.
      </p>
    ),
  },
  {
    id: 'types-of-cookies',
    heading: '2. Types of cookies we use',
    content: (
      <>
        <p>We use the following cookie categories:</p>
        <ul>
          <li><strong>Essential cookies:</strong> critical for navigation, page loads, and secure logins.</li>
          <li><strong>Analytics cookies:</strong> help us understand visitor engagement, popular portfolio items, and traffic sources (for example, Google Analytics).</li>
          <li><strong>Functional cookies:</strong> remember your preferred language or form auto-fills.</li>
          <li><strong>Marketing cookies:</strong> used to display relevant ad campaigns across social platforms.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'managing-cookies',
    heading: '3. Managing and disabling cookies',
    content: (
      <p>
        You can control or disable cookies via your browser settings at any time. Please note that disabling essential cookies may impact certain interactive features on our website.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie policy"
      subtitle="How cookies and browser tracking technologies are used by Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
