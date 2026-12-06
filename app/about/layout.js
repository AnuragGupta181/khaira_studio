// Share card for /about; the title, description and canonical come from app/about/page.js.
export const metadata = {
  openGraph: {
    title: "About Khaira Digital Solutions",
    description:
      "A remote team that builds AI and software end to end: fine-tuned Llama and Mistral models, RAG search, agents, and the apps and cloud around them.",
    url: "https://khairadigitalsolutions.com/about",
  },
};

export default function AboutLayout({ children }) {
  return <>{children}</>;
}
