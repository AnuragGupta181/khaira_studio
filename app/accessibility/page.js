import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Accessibility statement',
  description:
    'The accessibility standard this website follows and how to report a barrier to Khaira Digital Solutions Private Limited.',
  alternates: { canonical: '/accessibility' },
};

const sections = [
  {
    id: 'accessibility-commitment',
    heading: '1. Our accessibility commitment',
    content: (
      <p>
        Khaira Digital Solutions Private Limited is committed to ensuring digital accessibility for people of all abilities. We continuously improve user experience across our digital web applications and media content by applying WCAG 2.1 AA accessibility guidelines.
      </p>
    ),
  },
  {
    id: 'accessibility-features',
    heading: '2. Accessibility standards in place',
    content: (
      <>
        <p>Key accessibility features on our site include:</p>
        <ul>
          <li>High colour contrast ratios for dark and light interface components</li>
          <li>Keyboard navigation support and clear focus indicators</li>
          <li>Alt text descriptions for media graphics and logos</li>
          <li>Responsive font scaling across desktop and mobile screens</li>
        </ul>
      </>
    ),
  },
  {
    id: 'feedback-support',
    heading: '3. Accessibility feedback and help',
    content: (
      <p>
        We welcome your feedback on website accessibility. If you experience barriers while accessing any part of our website or services, please contact our team at{' '}
        <a href="mailto:info@khairadigital.com">info@khairadigital.com</a>.
      </p>
    ),
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPageLayout
      title="Accessibility statement"
      subtitle="Our commitment to inclusive digital design and accessibility standards at Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
