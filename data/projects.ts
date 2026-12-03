export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  /** Unique id, also used as the React key. */
  slug: string;
  title: string;
  category: string;
  description: string;
  highlights?: string[];
  tech: string[];
  /** Screenshot path under /public, e.g. "/projects/my-app.webp". */
  image?: string;
  /** Logo shown instead of a screenshot (e.g. for private projects), e.g. "/projects/logos/my-app.svg". */
  logo?: string;
  links?: ProjectLink[];
  /** Label shown instead of "Private / internal project" when there are no links, e.g. "Training project". */
  status?: string;
  /** Featured projects are shown first; the rest appear under "Show all projects". */
  featured?: boolean;
};

// To add a project: drop a screenshot in public/projects/ and add an object below.
// Projects appear in this order; the first featured one gets the large spotlight card.
export const projects: Project[] = [
  {
    slug: "hr-management-system",
    title: "B2B HR Management System",
    category: "SaaS · B2B",
    description:
      "A B2B HR platform used by ~20 companies to run their human-resource operations, built across both the back end and the front end.",
    highlights: [
      "Laravel back end with a Blade, Bootstrap and React front end",
      "CI/CD with GitHub Actions: pushes to main and staging deploy automatically",
      "Hosted on an Ubuntu VPS on DigitalOcean; APIs tested with Postman and Swagger",
    ],
    tech: ["Laravel", "Blade", "Bootstrap", "React", "GitHub Actions", "DigitalOcean"],
    image: "/projects/hr-management.webp",
    featured: true,
  },
  {
    slug: "the-plug",
    title: "The Plug — Performance Car Parts Store",
    category: "E-commerce",
    description:
      "WooCommerce store for premium aftermarket parts for Audi, BMW, Mercedes-Benz, MINI, Porsche and Toyota, where shoppers find parts that fit their exact car by vehicle, VIN or part number.",
    highlights: [
      "Built on WooCommerce with Elementor-designed pages",
      "HyperPay e-payment integration at checkout",
      "Customized catalog importer that loads products from CSV and XLSX files straight into the catalog",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor", "HyperPay", "PHP"],
    image: "/projects/the-plug.webp",
    status: "Launching soon",
    featured: true,
  },
  {
    slug: "naspro",
    title: "Naspro.ai — Company Website",
    category: "Corporate",
    description: "Company website presenting the Naspro product and its modules.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/naspro.webp",
    links: [{ label: "Live site", href: "https://naspro.ai" }],
    featured: true,
  },
  {
    slug: "clickfix",
    title: "Clickfix — Company Website",
    category: "Corporate",
    description: "Company website built with Next.js, with all content managed through Strapi.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Strapi"],
    image: "/projects/clickfix-home.webp",
    links: [{ label: "Live site", href: "https://clickfix.me" }],
    featured: true,
  },
  {
    slug: "niio",
    title: "NIIO — AI Customer Support Platform",
    category: "SaaS",
    description:
      "Responsive marketing website for NIIO, a platform for creating and deploying AI-powered customer support agents.",
    highlights: [
      "Interactive product sections for knowledge-base integrations, real-time data syncing and smart escalation workflows",
      "Showcases agent customization, analytics and enterprise security with a polished UI",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/niio.webp",
    links: [{ label: "Live demo", href: "https://niio-website-zeta.vercel.app" }],
    featured: true,
  },
  {
    slug: "wild-and-org",
    title: "Wild&Org — Headless CMS Web App",
    category: "Web App",
    description:
      "Responsive website with all content dynamically managed through a Strapi headless CMS, built and deployed end to end.",
    highlights: ["Designed and implemented the Strapi content types", "Next.js frontend consuming the CMS API"],
    tech: ["Next.js", "Strapi", "Headless CMS"],
    image: "/projects/wildandorg.webp",
    links: [{ label: "Live site", href: "https://wildandorg.com" }],
    featured: true,
  },
  {
    slug: "jaaz",
    title: "Jaaz.tech — Product Showcase",
    category: "Product",
    description: "Dynamic product showcase website designed and developed with a modern React / Next.js frontend.",
    tech: ["Next.js", "React"],
    image: "/projects/jaaz-home.webp",
    links: [{ label: "Live site", href: "https://jaaz.tech" }],
  },
  {
    slug: "saudico",
    title: "Saudico — Construction Company Website",
    category: "Corporate",
    description:
      "Company website for Saudi Constructioneers Ltd, an engineering and construction firm in Saudi Arabia, presenting its projects, expertise, careers and news.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/saudico.webp",
    links: [{ label: "Live site", href: "https://saudico-web.vercel.app" }],
    featured: true,
  },
  {
    slug: "tamleek",
    title: "Tamleek — Fractional Real-Estate Ownership",
    category: "Fintech · PropTech",
    description:
      "A platform built for Star Tech that lets users buy shares in listed properties and own a fraction of real estate.",
    highlights: [
      "Built the public website, admin dashboard and client dashboard",
      "REST API integration with Axios: authentication, e-payments and property listings",
      "Endpoints tested in Apidog; CI/CD to separate dev and production environments",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Axios"],
    image: "/projects/tamleek-home.webp",
    links: [{ label: "Live site", href: "https://tamleek.maktab.sa" }],
  },
  {
    slug: "quick-checkout",
    title: "Quick-Checkout (Beta)",
    category: "E-commerce · API",
    description:
      "Checkout platform connecting users, mobile apps and WooCommerce stores, in beta ahead of release on the WordPress.org plugin directory.",
    highlights: [
      "20+ Laravel REST API endpoints secured with JWT / Sanctum",
      "Webhooks and third-party API integration for Saudi National Address (short address) lookup",
      "Custom WordPress plugin (PHP REST API client) for WooCommerce stores",
    ],
    tech: ["Laravel", "JWT", "Sanctum", "Webhooks", "WordPress", "WooCommerce"],
    logo: "/projects/logos/quick-checkout.svg",
  },
  {
    slug: "biladmart",
    title: "Biladmart — E-commerce Store",
    category: "E-commerce",
    description: "E-commerce store with 700+ products, built on Laravel with the Bagisto package.",
    tech: ["Laravel", "Bagisto", "MySQL"],
    image: "/projects/biladmart.webp",
    links: [{ label: "Live site", href: "https://biladmart.com" }],
  },
  {
    slug: "gate-of-arts",
    title: "Gate of Arts — Artwork Marketplace",
    category: "Marketplace",
    description:
      "Marketplace for selling artworks by artists, with a multi-role dashboard and role-based access control.",
    tech: ["Laravel", "Bootstrap", "jQuery"],
    image: "/projects/gate-of-arts.webp",
    status: "Training project",
  },
  {
    slug: "masaheen",
    title: "Masaheen — Survey Engineering Profile",
    category: "Corporate",
    description: "Company profile for a survey engineering firm, built with full-stack JavaScript.",
    tech: ["NestJS", "Next.js"],
    image: "/projects/masaheen-home.webp",
    links: [{ label: "Live site", href: "https://masaheen.com" }],
  },
  {
    slug: "fintech-dashboard",
    title: "Fintech Dashboard & Delivery System",
    category: "Fintech",
    description:
      "Fintech dashboard providing analytics and insights, a website promoting the company's services, and a delivery system interface.",
    highlights: [
      "Dashboard and delivery-system frontend built with Next.js",
      "Company website built with WordPress Elementor",
    ],
    tech: ["Next.js", "WordPress", "Elementor"],
    image: "/projects/zein-group.webp",
    links: [{ label: "Company site", href: "https://zein-group.in" }],
  },
];
