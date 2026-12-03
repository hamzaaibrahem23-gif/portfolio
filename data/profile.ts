import type { IconType } from "react-icons";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
};

export const profile = {
  name: "Hamza Ibrahem",
  firstName: "Hamza",
  title: "Full-Stack Software Developer",
  role: "Laravel · Next.js · React · NestJS",
  tagline: "I build production-grade web applications — from secure APIs to polished, fast interfaces.",
  summary:
    "Full-Stack Software Developer with 4+ years of experience building SaaS, fintech, HR and e-commerce web applications with Laravel, PHP, Next.js, React, NestJS and TypeScript, from API design to CI/CD and VPS deployment.",
  about: [
    "I'm a full-stack developer who cares about the whole system — the database schema, the API contract, the deployment pipeline, and the pixel the user actually clicks. Over the past 4+ years I've shipped an HR management system, checkout and API integrations, fintech dashboards, e-commerce stores, and SaaS websites for teams across the region.",
    "I approach every project with an engineering mindset: clear architecture, secure authentication, maintainable code, and performance that holds up as the product grows. I work closely with cross-functional teams and follow modern web development best practices.",
  ],
  focusAreas: ["Fintech systems", "APIs & integrations", "SaaS platforms", "E-commerce systems", "Scalable full-stack architecture"],
  yearsOfExperience: "4+",
  location: "Latakia, Syria",
  email: "hamzaaibrahem23@gmail.com",
  phone: "+963 931 612 289",
  whatsapp: "https://wa.me/+963931612289",
  resume: "/Hamza-Ibrahem-Resume.pdf",
  photo: "/hamza.jpg",
  languages: [
    { name: "Arabic", level: "Native", value: 100 },
    { name: "English", level: "Very good", value: 75 },
  ],
};

export const socials: SocialLink[] = [
  { label: "WhatsApp", href: "https://wa.me/+963931612289", icon: FaWhatsapp },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hamza-ibrahem-bb5b99371", icon: FaLinkedinIn },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
