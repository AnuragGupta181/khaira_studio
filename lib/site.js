// Single source for company facts, services and products.
// Used by the homepage, the header, the footer, structured data and the sitemap.

// Google Tag Manager container. GA4 is configured inside it.
export const GTM_ID = "GTM-K7C53GJC";

export const SITE_URL = "https://www.khairadigital.com";

export const COMPANY = {
  brand: "Khaira Digital Solution",
  legalName: "Khaira Digital Solution Private Limited",
  email: "info@khairadigital.com",
  district: "Sector 120, Noida",
  region: "Uttar Pradesh",
  // Full postal address: structured data only, never printed on the page.
  postal: {
    streetAddress: "Prateek Laurel, Sector 120",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN",
  },
};

export const MAIN_ACTION = { label: "Request a proposal", href: "/#proposal" };

export const AI_SERVICES = [
  {
    name: "LLM fine-tuning",
    icon: "llm-fine-tuning",
    line: "Llama and Mistral adapted to your domain and data.",
  },
  {
    name: "RAG knowledge search",
    icon: "rag-search",
    line: "Answers from your files, with the source beside each one.",
  },
  {
    name: "AI agents",
    icon: "ai-agents",
    line: "Agents that read, decide and act inside your tools.",
  },
  {
    name: "Agentic chatbots",
    icon: "agentic-chatbots",
    line: "Chat that checks orders, books slots and files tickets.",
  },
  {
    name: "AI guardrails",
    icon: "ai-guardrails",
    line: "Injection filters, PII masking and logged, checked answers.",
  },
  {
    name: "Machine learning models",
    icon: "ml-models",
    line: "Forecasting, scoring and classification on your data.",
  },
  {
    name: "Workflow automation",
    icon: "workflow-automation",
    line: "Webhooks and API pipelines between your systems.",
  },
];

export const ENGINEERING_SERVICES = [
  {
    name: "Fullstack product development",
    icon: "fullstack",
    line: "Web and SaaS apps, database to interface.",
  },
  {
    name: "Frontend engineering",
    icon: "frontend",
    line: "Fast, accessible Next.js and React interfaces.",
  },
  {
    name: "Backend architecture",
    icon: "backend",
    line: "REST and GraphQL APIs on PostgreSQL.",
  },
  {
    name: "Mobile apps",
    icon: "mobile",
    line: "iOS and Android apps from one codebase.",
  },
  {
    name: "Web scraping and data",
    icon: "scraping",
    line: "Crawlers that deliver clean, structured data.",
  },
  {
    name: "Cloud and DevOps",
    icon: "cloud",
    line: "AWS, Azure and Google Cloud with Kubernetes.",
  },
  {
    name: "Enterprise tools",
    icon: "enterprise",
    line: "Custom ERP, CRM and internal tools.",
  },
  {
    name: "Chatbot integration",
    icon: "chatbot-integration",
    line: "Chat on your site, app and WhatsApp, wired to your backend.",
  },
];

export const TOOLS = [
  { id: "python", name: "Python", role: "ML pipelines", w: 40, h: 40 },
  { id: "meta", name: "Llama", role: "Open-source LLM", w: 40, h: 27, land: true },
  { id: "mistral", name: "Mistral AI", role: "Open-source LLM", w: 40, h: 36 },
  { id: "nextjs", name: "Next.js", role: "Web apps", w: 40, h: 40 },
  { id: "react", name: "React", role: "Interfaces", w: 40, h: 36 },
  { id: "nodejs", name: "Node.js", role: "APIs", w: 35, h: 40 },
  { id: "postgres", name: "PostgreSQL", role: "Databases", w: 39, h: 40 },
  { id: "docker", name: "Docker", role: "Containers", w: 40, h: 29, land: true },
  { id: "kubernetes", name: "Kubernetes", role: "Orchestration", w: 40, h: 39 },
  { id: "aws", name: "AWS", role: "Cloud", w: 40, h: 24, land: true },
  { id: "azure", name: "Azure", role: "Cloud", w: 40, h: 38 },
  { id: "google-cloud", name: "Google Cloud", role: "Cloud", w: 40, h: 32 },
];

export const PRODUCTS = [
  {
    name: "CityWeaver",
    title: "CityWeaver civic platform",
    line: "A civic platform where residents report local issues, follow city events and reach their local government.",
    stack: "Next.js, GIS, Node.js, PostgreSQL, Azure",
    // Real product screens, shown in a carousel on the homepage.
    screens: [
      { src: "/products/cityweaver-1.webp", alt: "CityWeaver home screen with the headline Empowering citizens, transforming cities and a Report an issue button" },
      { src: "/products/cityweaver-2.webp", alt: "CityWeaver city feed with local job posts and quick actions to report an issue" },
      { src: "/products/cityweaver-3.webp", alt: "CityWeaver job board with filters for category, job type and work mode" },
      { src: "/products/cityweaver-4.webp", alt: "CityWeaver community groups for colleges and local areas, each with a Join button" },
    ],
    link: { label: "Visit CityWeaver", href: "https://cityweaver.in/" },
  },
  {
    name: "Write Here",
    title: "Write Here e-learning platform",
    line: "An e-learning platform with virtual classrooms, course administration, a shared whiteboard and career planning for students.",
    stack: "React, WebSockets, Node.js, cloud hosting",
    screens: [
      { src: "/products/learning-1.webp", alt: "Learning app home for classes 6 to 12 with subjects, popular courses and learner counts" },
      { src: "/products/learning-2.webp", alt: "Career path screen showing the route from school to DevOps engineer as connected steps" },
      { src: "/products/learning-3.webp", alt: "Spreadsheet Essentials course page with quick, timed and full mock tests" },
    ],
    link: { label: "See the project", href: "/projects" },
  },
  {
    name: "GroLo",
    title: "GroLo local marketplace",
    line: "A marketplace where neighbourhood shops sell online, with a web store, a mobile app, a vendor portal and their own delivery riders.",
    stack: "Next.js, React Native, Node.js, PostgreSQL",
    screens: [
      { src: "/products/grolo-1.webp", alt: "GroLo home with nearby stalls, market categories and deals of the day with Add to basket buttons" },
      { src: "/products/grolo-2.webp", alt: "GroLo product page for a kitchen sieve sold by three shops, each with its price and delivery fee" },
      { src: "/products/grolo-3.webp", alt: "GroLo aisles page with grocery, beauty and kitchen categories and their sub-aisles" },
    ],
    link: { label: "Visit GroLo", href: "https://haat-store-omega.vercel.app/" },
  },
];

export const PROCESS = [
  {
    title: "Scope the problem",
    line: "We map the users, the data you hold and the result you need, then agree on scope, stack and timeline in writing.",
    img: "photo-f36476412",
    alt: "A person pinning notes to a planning board during a workshop",
  },
  {
    title: "Prototype and build",
    line: "A clickable prototype first, then the production code: interface, APIs, models and data pipelines.",
    img: "photo-f102159114",
    alt: "A laptop on a desk with code open in an editor",
  },
  {
    title: "Test with real data",
    line: "We test the software and the model's answers against your own data, with your team, before anything goes live.",
    img: "photo-f61684225",
    alt: "A laptop and a desktop monitor on a tidy wooden desk by a window",
  },
  {
    title: "Deploy and support",
    line: "We ship to AWS, Azure or Google Cloud with CI/CD, then monitor and improve the system after launch.",
    img: "photo-f200926909",
    alt: "A woman on a video call at her laptop, working from home with notes in hand",
  },
];

export const FAQ = [
  {
    q: "Which AI models do you work with?",
    a: "Mostly open-source models like Llama and Mistral, fine-tuned on your data.",
  },
  {
    q: "How do you keep a chatbot safe?",
    a: "Guardrails check every message in and out: prompt injection, personal data, off-topic asks and unsafe answers are blocked and logged.",
  },
  {
    q: "Can you deploy on our own cloud account?",
    a: "Yes. We deploy to AWS, Azure and Google Cloud accounts you already run.",
  },
  {
    q: "Do you build mobile apps too?",
    a: "Yes. Cross-platform iOS and Android apps, often with a web app and API.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes. We are a remote team and work with clients anywhere over calls and shared boards.",
  },
  {
    q: "How do we start a project with you?",
    a: "Send the form below. We reply by email with questions or a first plan.",
  },
];

// Footer and nav directory. Every link points to a page that exists in app/.
export const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "AI services", href: "/#ai" },
      { label: "Engineering", href: "/#engineering" },
      { label: "Consultancy", href: "/consultancy" },
      { label: "Marketing", href: "/marketing" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "CityWeaver", href: "https://cityweaver.in/" },
      { label: "Write Here", href: "/projects" },
      { label: "GroLo", href: "https://haat-store-omega.vercel.app/" },
      { label: "All projects", href: "/projects" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/business/pricing" },
      { label: "Advertise", href: "/advertise" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help", href: "/help" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Report abuse", href: "/report-abuse" },
      { label: "Grievance", href: "/legal/grievance" },
      { label: "Data sharing", href: "/legal/data-sharing" },
      { label: "PII and SPI policy", href: "/legal/pii-spi-policy" },
    ],
  },
];
