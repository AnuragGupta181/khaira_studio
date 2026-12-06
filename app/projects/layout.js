// Share card for /projects; the title, description and canonical come from app/projects/page.js.
export const metadata = {
  openGraph: {
    title: "Products by Khaira Digital Solutions",
    description:
      "CityWeaver, Write Here and GroLo: three web and mobile platforms Khaira Digital Solutions designed, built and runs.",
    url: "https://khairadigitalsolutions.com/projects",
    images: [{ url: "/products/cityweaver-1.webp", width: 1280, height: 642, alt: "The CityWeaver home screen" }],
  },
};

export default function ProjectsLayout({ children }) {
  return <>{children}</>;
}
