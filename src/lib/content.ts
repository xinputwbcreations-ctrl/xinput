import visvathaHome from "../assets/projects/visvatha-homepage.webp";
import visvathaAbout from "../assets/projects/visvatha-about.webp";
import visvathaContact from "../assets/projects/visvatha-contact.webp";
import ajiiHome from "../assets/projects/ajii-mane-homepage.png";
import ajiiBestsellers from "../assets/projects/ajii-mane-bestsellers.png";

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

export type Project = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  category?: string;
  status?: "Completed" | "In Development";
  href?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  tertiaryImage?: string;
  tertiaryAlt?: string;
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
    image: visvathaHome,
    imageAlt: "Visvatha Learning Centre homepage with introduction and visit links",
    imagePosition: "top",
    secondaryImage: visvathaAbout,
    secondaryAlt: "Visvatha Learning Centre About Us section describing its approach",
    tertiaryImage: visvathaContact,
    tertiaryAlt: "Visvatha Learning Centre contact section with enquiry form",
  },
  {
    id: "02",
    title: "Ajii Mane",
    category: "E-commerce Development",
    status: "In Development",
    summary: "Online store for Ajii Mane, a dehydrated and freeze-dried foods brand. Currently in development.",
    stack: ["React", "Vite"],
    image: ajiiHome,
    imageAlt: "Ajii Mane store homepage",
    imagePosition: "top",
    secondaryImage: ajiiBestsellers,
    secondaryAlt: "Ajii Mane bestsellers section",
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
