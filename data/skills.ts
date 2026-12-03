import type { IconType } from "react-icons";
import {
  SiApache,
  SiAxios,
  SiBootstrap,
  SiClaude,
  SiCss,
  SiCursor,
  SiDigitalocean,
  SiDocker,
  SiElementor,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGithubcopilot,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJquery,
  SiLaravel,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPm2,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiStrapi,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
  SiVercel,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";
import { BrainCircuit, Database, FlaskConical, LayoutTemplate, Server, ShoppingCart, Wrench, type LucideIcon } from "lucide-react";

export type Skill = {
  name: string;
  icon?: IconType;
};

export type SkillCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
  skills: Skill[];
  /** Featured categories span the full width of the grid. */
  featured?: boolean;
};

// Add a skill by appending to a category, or add a whole new category object.
// Skill names must be unique across categories (they key the icon sprite).
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces",
    icon: LayoutTemplate,
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "Blade" },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "jQuery / Ajax", icon: SiJquery },
      { name: "Axios", icon: SiAxios },
    ],
  },
  {
    title: "Backend & APIs",
    description: "Secure, scalable server logic",
    icon: Server,
    skills: [
      { name: "Laravel", icon: SiLaravel },
      { name: "PHP (OOP)", icon: SiPhp },
      { name: "NestJS", icon: SiNestjs },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Python", icon: SiPython },
      { name: "REST APIs" },
      { name: "JWT / Sanctum" },
      { name: "Webhooks" },
    ],
  },
  {
    title: "CMS & E-commerce",
    description: "Content-driven sites and stores",
    icon: ShoppingCart,
    skills: [
      { name: "WordPress", icon: SiWordpress },
      { name: "Elementor", icon: SiElementor },
      { name: "WooCommerce", icon: SiWoocommerce },
      { name: "Strapi", icon: SiStrapi },
      { name: "Bagisto" },
    ],
  },
  {
    title: "Databases",
    description: "Relational data modelling",
    icon: Database,
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    title: "DevOps & Cloud",
    description: "CI/CD, servers and deployment",
    icon: Wrench,
    skills: [
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "DigitalOcean", icon: SiDigitalocean },
      { name: "Ubuntu", icon: SiUbuntu },
      { name: "Nginx", icon: SiNginx },
      { name: "Apache", icon: SiApache },
      { name: "PM2", icon: SiPm2 },
      { name: "Vercel", icon: SiVercel },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "GitLab", icon: SiGitlab },
      { name: "Docker", icon: SiDocker },
    ],
  },
  {
    title: "API Testing & Teamwork",
    description: "Testing APIs and shipping in sprints",
    icon: FlaskConical,
    skills: [
      { name: "Postman", icon: SiPostman },
      { name: "Swagger", icon: SiSwagger },
      { name: "Apidog" },
      { name: "Jira", icon: SiJira },
      { name: "Agile / Scrum" },
    ],
  },
  {
    title: "AI Tools",
    description: "AI-assisted development for faster, cleaner delivery",
    icon: BrainCircuit,
    featured: true,
    skills: [
      { name: "Claude Code", icon: SiClaude },
      { name: "Cursor AI", icon: SiCursor },
      { name: "GitHub Copilot", icon: SiGithubcopilot },
    ],
  },
];
