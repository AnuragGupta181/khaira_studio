import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Report abuse',
  description:
    'How to report copyright infringement, impersonation or abuse involving Khaira Digital Solutions Private Limited.',
  alternates: { canonical: '/report-abuse' },
};

const sections = [
  {
    id: 'abuse-policy',
    heading: '1. Zero-tolerance abuse policy',
    content: (
      <p>
        Khaira Digital Solutions Private Limited maintains a strict zero-tolerance policy against copyright infringement, unauthorized use of intellectual property, fraudulent impersonation, spam, or abusive communications across all official channels.
      </p>
    ),
  },
  {
    id: 'reporting-procedure',
    heading: '2. How to report an incident',
    content: (
      <>
        <p>If you encounter unauthorized usage of your copyrighted content or abusive behavior involving our brand:</p>
        <ul>
          <li>Email our security team at <a href="mailto:admin@khairadigital.com">admin@khairadigital.com</a></li>
          <li>Include the link or URL to the reported material or communications</li>
          <li>Provide proof of ownership or authorization if filing a copyright (DMCA) claim</li>
        </ul>
      </>
    ),
  },
  {
    id: 'investigation-action',
    heading: '3. Investigation and resolution',
    content: (
      <p>
        Our security team investigates all valid reports within 48 hours and takes immediate corrective action, including removal of infringing assets, account suspension, or legal notification to authorities.
      </p>
    ),
  },
];

export default function ReportAbusePage() {
  return (
    <LegalPageLayout
      title="Report abuse"
      subtitle="Report copyright infringement, security concerns or abusive behaviour to Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
