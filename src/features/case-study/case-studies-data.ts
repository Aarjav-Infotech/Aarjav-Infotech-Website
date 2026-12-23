import { asset } from "@/lib/cdn";

export interface CaseStudyItem {
  id: string;
  number: string;
  title: string;
  tags: string[];
  subtitle: string;
  description: string;
  /** Shorter meta description, for when `description` exceeds ~160 characters. */
  metaDescription?: string;
  imageSrc: string;
  imageAlt: string;
  industry: string;
  technologies: string[];
  projectDetailsText: string[];
  projectResearchText: string[];
  projectResultsText: string[];
  metrics: { label: string; value: string }[];
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "sahaj-construction",
    number: "01",
    title: "Sahaj Construction",
    tags: ["REACT", "NODE.JS", "POSTGRESQL", "TAILWIND CSS", "UI/UX DESIGN"],
    subtitle: "Full-Stack Construction Website",
    description:
      "A complete full-stack construction company website built with Vite, React, Tailwind CSS, and Node.js. Designed to showcase projects, services, and company credentials with a modern, responsive layout optimised for mobile, tablet, and desktop.",
    metaDescription:
      "How we built a responsive full-stack website for Sahaj Construction with React and Node.js to showcase its projects, services, and credentials.",
    imageSrc: asset("/images/case-studys-1.png"),
    imageAlt: "Sahaj Construction Website Preview",
    industry: "Construction & Infrastructure",
    technologies: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "UI/UX Design",
    ],
    projectDetailsText: [
      "Sahaj Construction required a modern digital presence to showcase its large-scale infrastructure projects, government partnerships, and engineering expertise. The objective was to create a responsive website that reflects the company's credibility while making it easier for clients, stakeholders, and partners to explore its services and completed projects.",
      "We designed and developed a high-performance full-stack website with a clean, modern interface that highlights the company's portfolio, business capabilities, certifications, and ongoing initiatives. Built with React, Node.js, PostgreSQL, and Tailwind CSS, the platform delivers a seamless experience across desktop, tablet, and mobile devices while providing a scalable foundation for future growth.",
    ],
    projectResearchText: [
      "Before development began, we conducted a detailed analysis of Sahaj Construction's business objectives, target audience, and existing digital presence. The research focused on understanding how government agencies, enterprise clients, and project stakeholders interact with infrastructure companies online and what information they expect during their decision-making process.",
      "The website architecture was designed to prioritize project visibility, company credibility, and easy navigation. We introduced a structured content hierarchy, allowing users to quickly access services, completed projects, certifications, company information, and contact details. Special attention was given to responsive design, accessibility, page performance, and scalability to ensure the platform remains effective as the company continues to expand its portfolio.",
    ],
    projectResultsText: [
      "The new website significantly enhanced Sahaj Construction's digital presence by presenting its engineering capabilities through a modern and professional interface. The improved information architecture made it easier for visitors to explore projects, understand services, and engage with the company across all devices. The responsive design, optimized performance, and scalable full-stack architecture provide a reliable foundation for future business growth. With improved usability, stronger visual branding, and a seamless browsing experience, the platform now better represents the company's expertise while strengthening credibility among government agencies, enterprise clients, and infrastructure partners.",
    ],
    metrics: [
      { value: "On-time", label: "DELIVERY" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Full", label: "STACK" },
    ],
  },
  {
    id: "glamora-jewels",
    number: "02",
    title: "Glamora Jewels",
    tags: ["REACT", "NODE.JS", "POSTGRESQL", "CONTENT SEO"],
    subtitle: "Luxury Jewelry Landing Page",
    description:
      "A high-converting landing page for a fine jewelry brand focused on showcasing 10K, 14K & 18K gold with lab-grown diamonds. Delivered with fast load performance, optimised SEO, and a conversion-driven UI/UX across all devices.",
    metaDescription:
      "See how we built a fast, SEO-optimised landing page for Glamora Jewels to showcase gold jewelry set with lab-grown diamonds on every device.",
    imageSrc: asset("/images/case-studys-2.png"),
    imageAlt: "Glamora Jewels Landing Page Preview",
    industry: "Luxury Retail & E-Commerce",
    technologies: ["React", "Node.js", "PostgreSQL", "Content SEO"],
    projectDetailsText: [
      "Glamora Jewels needed a high-converting digital storefront to showcase fine lab-grown diamond jewelry lines and communicate brand quality directly to buyers.",
      "We built a tailored high-performance web experience focused on swift page transitions, mobile responsiveness, and high-resolution visual storytelling.",
    ],
    projectResearchText: [
      "Conducted research across luxury retail platforms to optimize high-density image delivery without sacrificing frame rate or page speed scores.",
    ],
    projectResultsText: [
      "Achieved a 40% boost in online inquiries and improved mobile engagement by over 50% within the first two months.",
    ],
    metrics: [
      { value: "On-time", label: "DELIVERY" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Top 3", label: "SEO RANK" },
    ],
  },
  {
    id: "delfa-pattern-generator",
    number: "03",
    title: "Delfa Pattern Generator",
    tags: ["NEXT.JS", "MACHINE LEARNING", "GAN", "PYTHON", "AI PLATFORM"],
    subtitle: "AI-Powered Textile Design Platform",
    description:
      "An AI-powered platform generating production-ready textile patterns using ML models trained on domain-specific datasets. Users customise parameters to create unique designs dynamically. Includes layer separation, image upscaling, and a credit-based system for controlled monetization.",
    metaDescription:
      "See how Delfa Pattern Generator uses machine learning to create production-ready textile patterns with layer separation and image upscaling.",
    imageSrc: asset("/images/case-studys-3.png"),
    imageAlt: "Delfa Pattern Generator Preview",
    industry: "AI & Textile Technology",
    technologies: [
      "Next.js",
      "Machine Learning",
      "GAN",
      "Python",
      "AI Platform",
    ],
    projectDetailsText: [
      "An end-to-end web platform leveraging generative adversarial networks (GANs) to assist textile designers in instantly creating high-resolution patterns.",
    ],
    projectResearchText: [
      "Focused on reducing generative model inferencing latencies and creating an intuitive UI for layered color separation controls.",
    ],
    projectResultsText: [
      "Accelerated designer turnaround time from days to minutes, processing thousands of generated variations daily.",
    ],
    metrics: [
      { value: "Real-time", label: "PROCESSING" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Custom", label: "AI ENGINE" },
    ],
  },
  {
    id: "zeeva-chemical-llp",
    number: "04",
    title: "Zeeva Chemical LLP",
    tags: [
      "NEXT.JS",
      "NODE.JS",
      "UI/UX DESIGN",
      "BRAND DESIGN",
      "RESPONSIVE WEB",
    ],
    subtitle: "Modern Corporate & Chemical Portfolio Website",
    description:
      "Zeeva Chemical LLP required a modern corporate website to strengthen its digital presence and professionally showcase its chemical and aerosol product portfolio.",
    imageSrc: asset("/images/case-studys-4.png"),
    imageAlt: "Zeeva Chemical LLP Website Preview",
    industry: "Chemical Manufacturing & Aerosol Products",
    technologies: [
      "Next.js",
      "Node.js",
      "UI/UX Design",
      "Brand Design",
      "Responsive Web",
    ],
    projectDetailsText: [
      "Zeeva Chemical LLP required a modern corporate website to strengthen its digital presence and professionally showcase its chemical and aerosol product portfolio.",
    ],
    projectResearchText: [
      "Before starting the design, we studied Zeeva Chemical LLP’s business model, product categories, and target customers.",
    ],
    projectResultsText: [
      "The redesigned website gave Zeeva Chemical LLP a more professional and credible digital identity.",
    ],
    metrics: [
      { value: "Product-Focused", label: "EXPERIENCE" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Scalable", label: "ARCHITECTURE" },
    ],
  },
  {
    id: "professor-andrew-caplin",
    number: "05",
    title: "Professor Andrew Caplin Website",
    tags: ["REACT", "NODE.JS", "OPENAI API", "GOOGLE ANALYTICS", "AI CHATBOT"],
    subtitle: "Interactive Academic Portfolio & AI Support Platform",
    description:
      "A modern academic portfolio platform presenting research, publications, and books with AI assistance.",
    imageSrc: asset("/images/case-studys-5.png"),
    imageAlt: "Professor Andrew Caplin Website Preview",
    industry: "Education & Academic Research",
    technologies: [
      "React",
      "Node.js",
      "OpenAI API",
      "Google Analytics",
      "AI Chatbot",
    ],
    projectDetailsText: [
      "Professor Andrew Caplin required a modern academic portfolio website to present his research in an accessible digital format.",
    ],
    projectResearchText: [
      "The research phase focused on understanding how students and researchers interact with academic platforms.",
    ],
    projectResultsText: [
      "The completed platform transformed the traditional academic portfolio into a more interactive experience.",
    ],
    metrics: [
      { value: "AI-Powered", label: "LEARNING SUPPORT" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Full Stack", label: "DEVELOPMENT" },
    ],
  },
  {
    id: "the-custom-club",
    number: "06",
    title: "The Custom Club",
    tags: ["SHOPIFY", "UI/UX DESIGN", "UI ANIMATION", "RESPONSIVE DESIGN"],
    subtitle: "High-End E-Commerce Jewelry Storefront",
    description:
      "A conversion-focused Shopify storefront showcasing fine jewelry collections with smooth animations.",
    imageSrc: asset("/images/case-studys-6.png"),
    imageAlt: "The Custom Club Preview",
    industry: "Jewelry & E-commerce",
    technologies: [
      "Shopify",
      "UI/UX Design",
      "UI Animation",
      "Responsive Design",
    ],
    projectDetailsText: [
      "The Custom Club required a modern, conversion-focused e-commerce experience.",
    ],
    projectResearchText: [
      "The research focused on understanding customer browsing patterns in luxury jewelry.",
    ],
    projectResultsText: [
      "The redesigned storefront created an engaging digital purchasing flow.",
    ],
    metrics: [
      { value: "Product-First", label: "SHOPPING EXPERIENCE" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Shopify", label: "E-COMMERCE" },
    ],
  },
  {
    id: "salepulse",
    number: "07",
    title: "SalePulse",
    tags: ["REACT", "DJANGO", "REDIS", "ORDER MANAGEMENT", "E-COMMERCE"],
    subtitle: "Imitation Jewelry Inventory & Order Management Platform",
    description:
      "A full-stack centralized management portal providing SKU-based inventory tracking and order workflows.",
    imageSrc: asset("/images/case-studys-7.png"),
    imageAlt: "SalePulse Management Platform Preview",
    industry: "Jewelry & Retail Management",
    technologies: [
      "React",
      "Django",
      "Redis",
      "Order Management",
      "E-commerce",
    ],
    projectDetailsText: [
      "SalePulse is an end-to-end imitation jewelry management platform designed to simplify inventory and sales.",
    ],
    projectResearchText: [
      "Focused on reducing operational friction across warehouse and shipping teams.",
    ],
    projectResultsText: [
      "Centralized order fulfillment cycles and improved real-time stock sync.",
    ],
    metrics: [
      { value: "Real-Time", label: "INVENTORY TRACKING" },
      { value: "End-to-End", label: "ORDER LIFECYCLE" },
      { value: "Centralized", label: "OPERATIONS" },
    ],
  },
  {
    id: "texone",
    number: "08",
    title: "TEXONE",
    tags: [
      "NEXT.JS",
      "NODE.JS",
      "ERP SOFTWARE",
      "CRM SOFTWARE",
      "PAYROLL & ACCOUNTING",
    ],
    subtitle: "Centralized Enterprise Textile ERP Platform",
    description:
      "A unified textile ERP linking accounting, procurement, manufacturing, and inventory workflows.",
    imageSrc: asset("/images/case-studys-8.png"),
    imageAlt: "TEXONE ERP Platform Preview",
    industry: "Textile & Manufacturing",
    technologies: [
      "Next.js",
      "Node.js",
      "ERP Software",
      "CRM Software",
      "Payroll & Accounting",
    ],
    projectDetailsText: [
      "TEXONE is a comprehensive Textile ERP platform designed to centralize and streamline complex operations.",
    ],
    projectResearchText: [
      "Studied the entire lifecycle from raw fiber procurement to wholesale shipments.",
    ],
    projectResultsText: [
      "Created unified visibility across multi-department operations.",
    ],
    metrics: [
      { value: "Unified", label: "ERP PLATFORM" },
      { value: "Real-Time", label: "DATA FLOW" },
      { value: "End-to-End", label: "OPERATIONS" },
    ],
  },
  {
    id: "procure-flow",
    number: "09",
    title: "Procure Flow",
    tags: [
      "NEXT.JS",
      "POSTGRESQL",
      "MICROSOFT AZURE",
      "MICROSOFT OUTLOOK",
      "ALERT NOTIFICATIONS",
    ],
    subtitle: "Role-Based Purchase Order Workflow Platform",
    description:
      "A centralized PO management solution offering multi-type PO support and role-based approval hierarchies.",
    imageSrc: asset("/images/case-studys-9.png"),
    imageAlt: "Procure Flow Platform Preview",
    industry: "Procurement & Enterprise Operations",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "Microsoft Azure",
      "Microsoft Outlook",
      "Alert Notifications",
    ],
    projectDetailsText: [
      "Procure Flow is a centralized purchase order management platform designed to simplify procurement approvals.",
    ],
    projectResearchText: [
      "Identified repetitive bottlenecks in traditional PO review loops.",
    ],
    projectResultsText: [
      "Cut down administrative approval latency across enterprise divisions.",
    ],
    metrics: [
      { value: "Automated", label: "PO WORKFLOWS" },
      { value: "Role-Based", label: "APPROVAL SYSTEM" },
      { value: "Real-Time", label: "NOTIFICATIONS" },
    ],
  },
];

export function getCaseStudy(
  id: string | null | undefined,
): CaseStudyItem | undefined {
  return CASE_STUDIES.find((item) => item.id === id);
}
