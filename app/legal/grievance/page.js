import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Grievance redressal',
  description:
    'How to submit a grievance to Khaira Digital Solutions Private Limited, who handles it, and how fast you get a reply.',
  alternates: { canonical: '/legal/grievance' },
};

const sections = [
  {
    id: 'grievance-framework',
    heading: '1. Grievance redressal mechanism',
    content: (
      <p>
        In accordance with Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules and IT Act provisions, Khaira Digital Solutions Private Limited maintains a dedicated Grievance Redressal mechanism to resolve client or user concerns promptly.
      </p>
    ),
  },
  {
    id: 'submitting-grievance',
    heading: '2. Submitting a grievance',
    content: (
      <>
        <p>To register a formal grievance regarding services, data protection, or copyright issues, please submit a written complaint containing:</p>
        <ul>
          <li>Full name, contact number, and business entity</li>
          <li>Detailed description of the grievance or disputed media content</li>
          <li>Relevant invoice number, project reference, or URL link</li>
          <li>Supporting documentary evidence</li>
        </ul>
      </>
    ),
  },
  {
    id: 'grievance-officer',
    heading: '3. Nodal grievance officer',
    content: (
      <address>
        <strong>Grievance Officer</strong>
        <br />
        Khaira Digital Solutions Private Limited
        <br />
        Official email: <a href="mailto:admin@khairadigital.com">admin@khairadigital.com</a>
      </address>
    ),
  },
  {
    id: 'resolution-timeline',
    heading: '4. Response and resolution timeline',
    content: (
      <p>
        The Grievance Officer shall acknowledge receipt of the complaint within 24 hours and resolve the grievance within 15 business days from the date of receipt.
      </p>
    ),
  },
];

export default function GrievancePage() {
  return (
    <LegalPageLayout
      title="Grievance redressal"
      subtitle="The official grievance process and contact for Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
