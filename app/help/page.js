/* eslint-disable @next/next/no-html-link-for-pages -- plain links on purpose: the kit scripts bind on page load, so a jump to the homepage is a full load */
import LegalPageLayout from '@/app/components/LegalPageLayout';

export const metadata = {
  title: 'Help centre',
  description:
    'How a software or AI project with Khaira Digital Solutions Private Limited starts, runs and is billed.',
  alternates: { canonical: '/help' },
};

const sections = [
  {
    id: 'getting-started',
    heading: '1. Getting started with a project',
    content: (
      <p>
        Khaira Digital Solutions Private Limited provides end-to-end fullstack product development, AI model fine-tuning, web scraping, and cloud deployment. You can start a project by scheduling an engineering consultation or <a href="/#proposal">requesting a proposal</a>.
      </p>
    ),
  },
  {
    id: 'engineering-process',
    heading: '2. Fullstack development and concept to code',
    content: (
      <>
        <p>Our agile software engineering workflow includes:</p>
        <ul>
          <li><strong>Architecture and requirements:</strong> technical blueprinting, database schema design, and API planning.</li>
          <li><strong>Rapid MVP sprint:</strong> concept-to-code prototyping with modern frameworks (React, Next.js, Node.js, FastAPI).</li>
          <li><strong>Quality assurance:</strong> unit testing, security vulnerability scanning, and performance optimization.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'ai-cloud',
    heading: '3. AI fine-tuning and cloud',
    content: (
      <p>
        We build custom fine-tuned LLM pipelines (RAG, Llama 3), automated web scraping clusters, and AWS/GCP cloud deployments (Docker, Kubernetes). Full source code ownership and documentation are delivered upon project completion.
      </p>
    ),
  },
  {
    id: 'billing-support',
    heading: '4. Billing and invoices',
    content: (
      <p>
        Invoices are generated upon milestone confirmation with full GST tax details. Corporate payment modes include bank wire transfer, UPI, or corporate card. For billing support, email{' '}
        <a href="mailto:info@khairadigital.com">info@khairadigital.com</a>.
      </p>
    ),
  },
];

export default function HelpPage() {
  return (
    <LegalPageLayout
      title="Help centre"
      subtitle="Common questions about software and AI projects with Khaira Digital Solutions Private Limited."
      lastUpdated="August 2026"
      sections={sections}
    />
  );
}
