import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'PII and SPI data policy',
  description:
    'How Khaira Digital Solutions Private Limited collects, stores, keeps and erases personally identifiable and sensitive personal information.',
  alternates: { canonical: '/legal/pii-spi-policy' },
};

const sections = [
  {
    id: 'pii-spi-definition',
    heading: '1. Understanding PII and SPI data',
    content: (
      <p>
        Personally Identifiable Information (PII) includes data that can directly or indirectly identify an individual (such as name, phone number, physical address, or IP address). Sensitive Personal Data or Information (SPI) encompasses financial details, payment credentials, biometric data, or authentication credentials governed by IT Rules and DPDPA guidelines.
      </p>
    ),
  },
  {
    id: 'collection-scope',
    heading: '2. Scope of PII and SPI handling',
    content: (
      <>
        <p>Khaira Digital Solutions Private Limited collects PII / SPI strictly for verified business transactions:</p>
        <ul>
          <li>Client onboarding, invoicing, GST compliance details</li>
          <li>Voiceover artist and freelancer contracts, payment details</li>
          <li>Authorized contact details for project coordination</li>
        </ul>
      </>
    ),
  },
  {
    id: 'protection-protocols',
    heading: '3. Data security and storage controls',
    content: (
      <p>
        SPI data (such as payment records or credentials) is stored in encrypted digital environments adhering to AES-256 standards. Access is governed by multi-factor authentication (MFA) and strict role-based authorization rules.
      </p>
    ),
  },
  {
    id: 'data-retention-erasure',
    heading: '4. Data retention and erasure',
    content: (
      <p>
        We retain PII / SPI only for the period necessary to complete project services and satisfy legal, accounting, or regulatory requirements. Clients may request destruction of non-statutory PII by emailing{' '}
        <a href="mailto:admin@khairadigital.com">admin@khairadigital.com</a>.
      </p>
    ),
  },
];

export default function PiiSpiPolicyPage() {
  return (
    <LegalPageLayout
      title="PII and SPI data policy"
      subtitle="How Khaira Digital Solutions Private Limited safeguards personally identifiable and sensitive personal information."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
