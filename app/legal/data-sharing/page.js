import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Data sharing policy',
  description:
    'When and why Khaira Digital Solutions Private Limited shares data with third parties, and what it never shares.',
  alternates: { canonical: '/legal/data-sharing' },
};

const sections = [
  {
    id: 'data-sharing-overview',
    heading: '1. Overview of the data sharing policy',
    content: (
      <p>
        At Khaira Digital Solutions Private Limited, we prioritize maintaining client data privacy and confidentiality. This Data Sharing Policy outlines how, when, and why personal or commercial data may be shared with trusted third parties during service delivery.
      </p>
    ),
  },
  {
    id: 'third-party-partners',
    heading: '2. Third-party service providers',
    content: (
      <>
        <p>We may share essential data with vetted partner infrastructure services only as necessary to fulfill project requirements:</p>
        <ul>
          <li>Cloud storage and asset transfer networks (for example, AWS, Google Cloud)</li>
          <li>Payment processors and banking portals (for example, Razorpay, UPI gateway)</li>
          <li>Communication and project management tools</li>
        </ul>
        <p>All service partners are legally bound to strictly process data according to our data protection guidelines.</p>
      </>
    ),
  },
  {
    id: 'legal-compliance',
    heading: '3. Disclosure for legal obligations',
    content: (
      <p>
        We may disclose client or user information if required by law enforcement, judicial proceedings, or statutory regulatory bodies under Indian jurisdiction to enforce our legal rights or respond to legal subpoenas.
      </p>
    ),
  },
  {
    id: 'no-sale',
    heading: '4. Absolute no-sale commitment',
    content: (
      <p>
        Khaira Digital Solutions Private Limited under no circumstances sells, leases, trades, or monetizes client contact lists, business metrics, or media assets to external advertising brokerages or third parties.
      </p>
    ),
  },
];

export default function DataSharingPage() {
  return (
    <LegalPageLayout
      title="Data sharing policy"
      subtitle="How data is transmitted and protected across partner networks by Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
