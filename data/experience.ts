export type Experience = {
  role: string;
  company: string;
  /** Employment type, e.g. "Full-time · Remote". */
  type?: string;
  /** Display strings, e.g. "Mar 2024". Use "Present" for a current role. */
  start: string;
  end: string;
  achievements: string[];
  tech?: string[];
};

// Listed top to bottom on the timeline — add new roles at the top.
export const experience: Experience[] = [
  {
    role: "Full-Stack Web Developer",
    company: "DEVSY Tech",
    type: "Full-time · Remote",
    start: "Mar 2024",
    end: "Present",
    achievements: [
      "Built the back end (Laravel) and front end (Blade, Bootstrap, React) of a B2B HR management system used by ~20 companies; tested its APIs in Postman and supported QA through Swagger",
      "Set up CI/CD with GitHub Actions that auto-deploys every push to the main and staging branches, and shipped in Agile/Scrum sprints tracked in Jira",
      "Configured Ubuntu VPS servers on DigitalOcean with Nginx, Apache and PM2 for the HRMS and the company's Next.js websites",
      "Built The Plug, a WooCommerce and Elementor store for performance car parts, with HyperPay payments and a customized CSV/XLSX catalog importer (fully functional, awaiting client launch)",
      "Building Quick-Checkout (beta): 20+ Laravel REST API endpoints with JWT / Sanctum, webhooks, Saudi National Address lookup and a companion WooCommerce plugin",
      "Delivered the Naspro.ai, Clickfix, NIIO and Saudico websites with Next.js, TypeScript and Tailwind CSS",
    ],
    tech: ["Laravel", "React", "Next.js", "TypeScript", "Tailwind CSS", "WooCommerce", "GitHub Actions", "DigitalOcean", "Nginx", "PM2"],
  },
  {
    role: "Front-End Developer",
    company: "Star Tech",
    type: "Part-time · Remote",
    start: "Jun 2026",
    end: "Jul 2026",
    achievements: [
      "Built the public website, admin dashboard and client dashboard of Tamleek, a Saudi fractional real-estate ownership platform",
      "Integrated the back-end REST APIs with Axios (authentication, e-payments, property listings) and tested endpoints in Apidog",
      "Shipped via CI/CD to separate dev and production environments in Agile sprints tracked in Jira",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Axios", "Apidog"],
  },
  {
    role: "Full-Stack Web Developer",
    company: "Leading Cities Company",
    type: "Freelance · Remote",
    start: "Oct 2023",
    end: "Apr 2026",
    achievements: [
      "Launched Biladmart, an e-commerce store with 700+ products, built with Laravel, Bagisto and MySQL",
      "Built the Masaheen survey-engineering company website with full-stack JavaScript (NestJS back end, Next.js front end)",
    ],
    tech: ["Laravel", "Bagisto", "MySQL", "NestJS", "Next.js"],
  },
  {
    role: "Back-End Developer",
    company: "Future Code",
    start: "Sep 2023",
    end: "Dec 2023",
    achievements: [
      "Built 30+ Laravel REST API endpoints powering a ride-booking platform's Flutter mobile app and React admin dashboard",
      "Implemented the core trip flow: drivers send trip notifications, and users accept to ride with them",
      "Tested the API endpoints in Postman with the mobile and dashboard developers",
    ],
    tech: ["Laravel", "REST APIs", "Postman"],
  },
  {
    role: "Full-Stack Web Developer",
    company: "Eterna Tech",
    start: "Nov 2022",
    end: "Apr 2023",
    achievements: [
      "Developed a fintech dashboard using the Next.js framework",
      "Created the company website with WordPress Elementor",
      "Worked on the frontend of a delivery system project with Next.js",
    ],
    tech: ["Next.js", "WordPress", "Elementor"],
  },
];
