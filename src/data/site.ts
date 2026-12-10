import type { StaticImageData } from "next/image";
import masteryMadeShot from "@/assets/projects/masterymade.webp";
import drivmanShot from "@/assets/projects/drivman.webp";
import colorLaysShot from "@/assets/projects/colorlays.webp";
import drivmanMark from "@/assets/logos/drivman-mark.webp";
import aceLogo from "@/assets/logos/ace.webp";
import colorLaysMark from "@/assets/logos/colorlays-mark.webp";
import streetLinkMark from "@/assets/logos/streetlink-mark.svg";

/**
 * All site content lives here. Text is taken from Shiv Singh's CV.
 * Anything wrapped in [square brackets] or marked PLACEHOLDER is not real
 * information yet — replace it before publishing.
 */

export const site = {
  name: "Shiv Singh",
  roleLines: ["FRONTEND", "DEVELOPER"] as const,
  description:
    "Frontend Developer building web applications and user-facing, AI-powered products for clients across e-commerce, education and the public sector.",
  email: "shivsdedev@gmail.com",
  phone: "+91 8081328510",
  address: "Delhi, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  availability: "Immediate Remote Joiner",
  bookingUrl: "mailto:shivsdedev@gmail.com?subject=15%20min%20call", // swap for a Calendly/Cal.com link if you have one
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
];

/** `logo` = image shown in a white tile; `monogram` is used when there is no logo file. */
export type Client = { name: string; person: string; logo?: StaticImageData; monogram?: string };

export const clientLogos: Client[] = [
  { name: "Drivman", person: "Sanyog Gupta", logo: drivmanMark },
  { name: "Mastery Made", person: "Jason McDonald", monogram: "MM" },
  { name: "Street Link", person: "Emmanuel", logo: streetLinkMark },
  { name: "Ace Institute", person: "Anuj Mittal", logo: aceLogo },
  { name: "ColorLays", person: "Bhawna Singh", logo: colorLaysMark },
];

/** Headline pieces: `accent` = orange gradient, `strong` = dark, `muted` = gray. */
export type HeadlinePart = { text: string; tone: "accent" | "strong" | "muted" };

export const aboutHeadline: HeadlinePart[] = [
  { text: "Frontend Developer", tone: "accent" },
  { text: " with 6+ years of professional experience building web applications and user-facing products,", tone: "strong" },
  { text: " for clients across e-commerce, education and the public sector.", tone: "muted" },
];

export const aboutIntro =
  "Builds web applications for clients across e-commerce, education and public-sector platforms, from online stores to AI-powered products with chat-based assistants. A background in REST APIs (Python, FastAPI, Django REST Framework) and LLM integration (GPT and Claude APIs) means the interfaces connect cleanly to the services behind them. Comfortable working with international teams across time zones and open to remote-first roles.";

export const stats = {
  experience: { value: "6+", label: "Years of professional experience building web applications and user-facing products." },
  award: { title: "Best Programmer of the Year", detail: "Digi Interacts · 2024" },
  availability: { value: "Remote", label: "Immediate joiner, open to remote-first roles" },
  highlight:
    "Freelance since 2024: end-to-end software, automation and AI integration for clients across e-commerce, education and public-sector platforms.",
};

export const experience = [
  {
    role: "Freelance Developer",
    company: "Independent clients",
    period: "2024 – Present",
    points: [
      "Deliver end-to-end web projects for independent clients across e-commerce, education and public-sector platforms.",
      "Developed a chat-based assistant management system with multi-agent coordination for Align360 Influencer.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Digi Interacts, Delhi",
    period: "2022 – 2024",
    points: [
      "Built web applications, database-driven features and automation solutions for client projects.",
      "Received the Best Programmer of the Year award (2024).",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "DigiCoders Technologies, Lucknow",
    period: "2019 – 2022",
    points: [
      "Worked on Online Form India, a centralised platform for government and public-sector forms.",
      "Designed support for multiple form workflows with validation, dynamic fields and user-friendly data processing.",
    ],
  },
];

export const skills = [
  { group: "API Integration", items: ["RESTful APIs", "OpenAI GPT", "Claude API", "Agentic AI"] },
  { group: "Supporting Backend", items: ["Python", "FastAPI", "Django REST Framework"] },
  { group: "Tools & Delivery", items: ["Git", "Docker", "CI/CD", "AWS", "Jira"] },
];

export const education = {
  degree: "Bachelor of Science in Computer Science & Engineering",
  school: "University of Allahabad",
};

export type Project = {
  title: string;
  titleAccent?: string;
  client: string;
  description: string;
  tags: string[];
  theme: "blue" | "lavender" | "sunset" | "rose" | "ember";
  href?: string;
  image?: StaticImageData;
  /** Show the image as a centred logo on white instead of a full-bleed screenshot. */
  imageIsLogo?: boolean;
};

export const projects: Project[] = [
  {
    title: "Drivman",
    client: "Sanyog Gupta",
    description: "E-commerce platform for car accessories, with floor mats matched to each car's exact brand and model.",
    tags: ["E-commerce", "Car Accessories"],
    theme: "lavender",
    href: "https://drivman.com",
    image: drivmanShot,
  },
  {
    title: "Color",
    titleAccent: "Lays",
    client: "Bhawna Singh, Founder",
    description:
      "An elegant e-commerce store for handmade clay art, storytelling pictures and custom portraits, made in India.",
    tags: ["E-commerce", "Art & Portraits", "Custom Orders"],
    theme: "rose",
    href: "https://colorlays.com",
    image: colorLaysShot,
  },
  {
    title: "Mastery",
    titleAccent: "Made",
    client: "Jason McDonald",
    description:
      "Align360 Influencer, an AI-driven influencer platform in the MasteryMade ecosystem where users manage AI assistants and their followers. Built a chat-based assistant management system with multi-agent coordination.",
    tags: ["Chat Assistant", "Agentic AI", "Multi-agent"],
    theme: "blue",
    href: "https://masterymade.com",
    image: masteryMadeShot,
  },
  {
    title: "Online Form",
    titleAccent: "India",
    client: "DigiCoders Technologies",
    description:
      "Centralised platform for government and public-sector forms, with multiple form workflows, validation and dynamic fields, and a GPT-powered chatbot that guides users through form selection.",
    tags: ["Form Workflows", "Dynamic Fields", "GPT Chatbot"],
    theme: "lavender",
  },
  {
    title: "ACE",
    titleAccent: "Institute",
    client: "Anuj Mittal",
    description: "Marketplace automation for ACE, ApTalk Centre for English.",
    tags: ["Automation", "Marketplace", "Education"],
    theme: "ember",
    image: aceLogo,
    imageIsLogo: true,
  },
];

/** Client feedback. `client` must match a name in `clientLogos` so the card shows that logo. */
export type Testimonial = { name: string; client: string; role: string; quote: string };

export const testimonials: Testimonial[] = [
  {
    name: "Jason McDonald",
    client: "Mastery Made",
    role: "Mastery Made",
    quote:
      "Shiv took a fairly ambitious idea, a multi-agent AI assistant for our influencer platform, and turned it into something that actually works in production. He thinks in systems, communicates clearly across time zones and never left us guessing about where things stood.",
  },
  {
    name: "Bhawna Singh",
    client: "ColorLays",
    role: "Founder, ColorLays",
    quote:
      "I wanted the store to feel as handmade as the art itself, and Shiv understood that from day one. The site is elegant, easy for me to manage, and my customers love browsing it.",
  },
  {
    name: "Emmanuel",
    client: "Street Link",
    role: "Street Link",
    quote:
      "Shiv brought real rigour to our ML work. He built the pipelines end to end and made sure the reports coming in were processed reliably, which matters when the goal is getting help to people faster.",
  },
  {
    name: "Sanyog Gupta",
    client: "Drivman",
    role: "Drivman",
    quote:
      "Matching every mat to the exact car brand and model is not simple, but Shiv made the catalogue feel effortless for our customers. Quick, dependable and always a step ahead.",
  },
  {
    name: "Anuj Mittal",
    client: "Ace Institute",
    role: "Ace Institute",
    quote:
      "The marketplace automation Shiv set up saves our team hours of manual work every week. He listened carefully, delivered on time and was happy to refine things until they fit the way we work.",
  },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "End-to-end web projects for clients across e-commerce, education and public-sector platforms, from online stores to AI-powered products.",
  },
  {
    q: "Do you work with AI and LLMs?",
    a: "Yes: LLM integration (OpenAI GPT, Claude API) into user-facing products, including a chat-based assistant management system and a GPT-powered chatbot that guides users through forms.",
  },
  {
    q: "Are you available for remote work?",
    a: "Yes. I'm an immediate remote joiner, comfortable working with international teams across time zones and open to remote-first roles.",
  },
  {
    q: "How much experience do you have?",
    a: "6+ years: DigiCoders Technologies, Lucknow (2019–2022), Digi Interacts, Delhi (2022–2024), and freelance since 2024.",
  },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tonysdedev/", icon: "linkedin" },
] as const;
