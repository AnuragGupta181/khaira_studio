import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Refund and cancellation policy',
  description:
    'Project cancellations, refunds by stage, revision cycles and refund timing at Khaira Digital Solutions Private Limited.',
  alternates: { canonical: '/legal/refund-policy' },
};

const sections = [
  {
    id: 'cancellation-policy',
    heading: '1. Project cancellation policy',
    content: (
      <p>
        Clients may request project cancellation prior to commencement of active production (for example, scriptwriting, studio recording, or video editing). Upon written cancellation request, advance deposits may be refunded after deducting initial setup costs or administrative fees incurred.
      </p>
    ),
  },
  {
    id: 'refund-eligibility',
    heading: '2. Refund terms and conditions',
    content: (
      <>
        <p>Refund eligibility for commercial media packages is determined as follows:</p>
        <ul>
          <li><strong>Pre-production stage:</strong> 80% refund if cancelled before voiceover or video editing begins.</li>
          <li><strong>In-production stage:</strong> partial refund evaluated based on completed work percentage.</li>
          <li><strong>Post-delivery or completed projects:</strong> no refunds are issued once final high-resolution master files or raw media deliverables have been handed over.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'revision-process',
    heading: '3. Revisions and quality assurance',
    content: (
      <p>
        If deliverables do not meet agreed specification milestones, clients are entitled to included revision cycles to adjust audio tone, video cuts, or graphic elements before requesting final sign-off.
      </p>
    ),
  },
  {
    id: 'refund-processing-time',
    heading: '4. Refund processing window',
    content: (
      <p>
        Approved refunds will be processed via bank transfer or original payment method within 7 to 10 business days from the date of formal approval.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund and cancellation policy"
      subtitle="Project cancellations, refunds and revision cycles at Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
