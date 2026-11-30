import visvathaHome from "../assets/projects/visvatha-homepage.webp";
import visvathaAbout from "../assets/projects/visvatha-about.webp";
import visvathaContact from "../assets/projects/visvatha-contact.webp";
import ajiiHome from "../assets/projects/ajii-mane-homepage.webp";
import ajiiIntro from "../assets/projects/ajii-mane-intro.webp";
import ajiiBestsellers from "../assets/projects/ajii-mane-bestsellers.webp";

import {
  Globe, ShoppingBag, Rocket, Briefcase, AppWindow, Wrench,
  Cpu, Smartphone, Gauge, Puzzle, MousePointerClick, LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export const EASE = [0.16, 1, 0.3, 1] as const;

export const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const SERVICES: { title: string; text: string; tag: string; icon: LucideIcon; accent: string }[] = [
  { title: "Business Website Development", text: "Clear, credible sites that explain what you do and turn visitors into enquiries.", tag: "Multi-page, CMS-ready", icon: Globe, accent: "#22d3ee" },
  { title: "E-commerce Development", text: "Online stores with catalogues, carts and payments, built to sell on phones first.", tag: "Catalogue, cart, checkout", icon: ShoppingBag, accent: "#3b82f6" },
  { title: "Landing Page Development", text: "Single-purpose pages for launches and campaigns, tuned for speed and sign-ups.", tag: "Fast, focused, measurable", icon: Rocket, accent: "#8b5cf6" },
  { title: "Portfolio Websites", text: "Personal sites that show your work properly, with room for full case studies.", tag: "Work, story, contact", icon: Briefcase, accent: "#e5e7eb" },
  { title: "Custom Web Applications", text: "Dashboards, booking tools and internal systems built around your workflow.", tag: "Auth, data, dashboards", icon: AppWindow, accent: "#38bdf8" },
  { title: "Website Maintenance", text: "Updates, fixes, backups and performance checks so your site stays current.", tag: "Updates, backups, fixes", icon: Wrench, accent: "#a78bfa" },
];

export type ProjectScreenshot = {
  src: string;
  title: string;
  description: string;
  alt: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  category?: string;
  status?: "Completed" | "In Development";
  href?: string;
  screenshots: ProjectScreenshot[];
};

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "Visvatha Learning Centre",
    category: "Institutional Website",
    status: "Completed",
    summary: "Designed and developed a responsive website for Visvatha Learning Centre, a sensory-friendly learning space in Korattur, Chennai. The site introduces the centre and its individualised approach, presents its programs and admissions information, shares a glimpse of the learning environment, and gives families clear ways to make an enquiry or arrange a visit.",
    stack: ["React", "Vite"],
    href: "https://visvathaspecialschool.com/",
    screenshots: [
      {
        src: visvathaHome,
        title: "Homepage",
        description: "Introduces the learning centre, its approach and the welcoming environment it offers to children and families.",
        alt: "Visvatha Learning Centre homepage",
      },
      {
        src: visvathaAbout,
        title: "About the Centre",
        description: "Explains the centre's philosophy, individualised learning approach and the people who support each child.",
        alt: "Visvatha Learning Centre About Us page",
      },
      {
        src: visvathaContact,
        title: "Contact & Enquiries",
        description: "Makes it easy for parents to find contact details, ask questions and send an enquiry.",
        alt: "Visvatha Learning Centre contact and enquiry page",
      },
    ],
  },
  {
    id: "02",
    title: "Ajii Mane",
    category: "E-commerce Development",
    status: "In Development",
    summary: "Online store for Ajii Mane, a dehydrated and freeze-dried foods brand. Currently in development.",
    stack: ["React", "Vite"],
    screenshots: [
      {
        src: ajiiHome,
        title: "Homepage",
        description: "Establishes the brand identity and introduces its dehydrated, powdered and freeze-dried food range.",
        alt: "Ajii Mane e-commerce homepage",
      },
      {
        src: ajiiIntro,
        title: "Brand & Product Categories",
        description: "Presents the brand's natural-food positioning and helps visitors explore the main product categories.",
        alt: "Ajii Mane welcome section and product categories",
      },
      {
        src: ajiiBestsellers,
        title: "Bestsellers",
        description: "Shows the product-card layout, sample product information and shopping actions.",
        alt: "Ajii Mane bestsellers product section",
      },
    ],
  },
];

export const PROCESS = [
  { title: "Discovery", text: "We learn your goals, audience and constraints before anything is designed." },
  { title: "Planning", text: "Pages, features and structure are mapped into a scope and timeline you can approve." },
  { title: "Design", text: "Layout, type and motion are designed for your brand and reviewed on real screen sizes." },
  { title: "Development", text: "Clean, modular code on modern tools, so the site stays easy to extend." },
  { title: "Testing", text: "Checked across devices and browsers for speed, accessibility and edge cases." },
  { title: "Deployment", text: "Launched on reliable hosting with your domain, then handed over with documentation." },
];

export const WHY: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Modern technologies", text: "React, TypeScript and current tooling instead of dated templates.", icon: Cpu },
  { title: "Responsive development", text: "Designed separately for phone, tablet and desktop, not just shrunk down.", icon: Smartphone },
  { title: "Performance-focused", text: "Lean code and optimised assets so pages load quickly.", icon: Gauge },
  { title: "Custom solutions", text: "Built around your needs, not assembled from a pre-made theme.", icon: Puzzle },
  { title: "User-centric design", text: "Clear structure and readable interfaces that guide people to what they came for.", icon: MousePointerClick },
  { title: "Reliable support", text: "Help after launch with fixes, changes and updates.", icon: LifeBuoy },
];

export const PROJECT_TYPES = ["Business website", "E-commerce", "Landing page", "Portfolio", "Custom web app", "Maintenance", "Something else"];
