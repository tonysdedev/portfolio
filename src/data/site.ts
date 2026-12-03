import type { StaticImageData } from "next/image";
import masteryMadeShot from "@/assets/projects/masterymade.webp";
import drivmanShot from "@/assets/projects/drivman.webp";
import colorLaysShot from "@/assets/projects/colorlays.webp";
import drivmanMark from "@/assets/logos/drivman-mark.webp";
import aceLogo from "@/assets/logos/ace.webp";
import colorLaysMark from "@/assets/logos/colorlays-mark.webp";
import streetLinkShot from "@/assets/projects/streetlink.webp";
import streetLinkMark from "@/assets/logos/streetlink-mark.svg";

/**
 * All site content lives here. Text is taken from Tony Singh's CV.
 * Anything wrapped in [square brackets] or marked PLACEHOLDER is not real
 * information yet — replace it before publishing.
 */

export const site = {
  name: "Tony Singh",
  roleLines: ["FULL STACK", "DEVELOPER"] as const,
  description:
    "Full Stack Developer building web applications, REST APIs, automation and AI-integrated products end to end.",
  email: "tonysdedev@gmail.com",
  phone: "+91 8081328510",
  address: "Delhi, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  availability: "Immediate Remote Joiner",
  bookingUrl: "mailto:tonysdedev@gmail.com?subject=15%20min%20call", // swap for a Calendly/Cal.com link if you have one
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
  { text: "Full Stack Developer", tone: "accent" },
  { text: " with 6+ years of professional experience building web applications, REST APIs,", tone: "strong" },
  { text: " automation and AI-integrated products end to end.", tone: "muted" },
];

export const aboutIntro =
  "Works across Python, FastAPI, Django/DRF, MySQL, PostgreSQL, MongoDB and Redis, with hands-on experience in LLM integration (GPT and Claude APIs), agentic AI workflows and ML model deployment. Comfortable working with international teams across time zones and open to remote-first roles.";

export const stats = {
  experience: { value: "6+", label: "Years of professional experience building web applications, REST APIs and AI products." },
  award: { title: "Best Programmer of the Year", detail: "Digi Interacts · 2024" },
  availability: { value: "Remote", label: "Immediate joiner, open to remote-first roles" },
  highlight:
    "Freelance since 2024: end-to-end software, automation and AI integration for clients across e-commerce, education and public-sector platforms.",
};

export const experience = [
  {
    role: "Freelance Full Stack Developer",
    company: "Independent clients",
    period: "2024 – Present",
    points: [
      "Build backend services with Python and FastAPI and integrate LLM capabilities (Claude, GPT) into production workflows.",
      "Packaged and deployed ML models with BentoML, managed with Docker and CI/CD workflows.",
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
      "Developed and maintained backend systems with Django REST Framework, MySQL and Redis.",
      "Designed and implemented RESTful APIs focused on performance, security and maintainability.",
    ],
  },
];

export const skills = [
  { group: "Backend", items: ["Python", "FastAPI", "Django", "Django REST Framework", "Microservices"] },
  { group: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firestore"] },
  { group: "AI & ML", items: ["OpenAI GPT", "Claude API", "Agentic AI", "Prompt Automation", "Fine-tuning", "BentoML"] },
  { group: "Cloud & DevOps", items: ["AWS Lambda", "SQS", "S3", "AppSync", "Docker", "CI/CD", "Git"] },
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
    title: "Street",
    titleAccent: "Link",
    client: "Emmanuel",
    description:
      "AI/ML work for a UK government-backed platform that helps connect people sleeping rough with local support services. Built end-to-end ML pipelines and LLM-based processing of user-reported data to help authorities respond faster.",
    tags: ["ML Pipelines", "LLM", "Fine-tuning", "EDA"],
    theme: "sunset",
    href: "https://thestreetlink.org.uk",
    image: streetLinkShot,
  },
  {
    title: "Mastery",
    titleAccent: "Made",
    client: "Jason McDonald",
    description:
      "Align360 Influencer, an AI-driven influencer platform in the MasteryMade ecosystem. Built agentic AI workflows, a chat-based assistant management system with multi-agent coordination, and FastAPI services for real-time AI interactions.",
    tags: ["Agentic AI", "Multi-agent", "FastAPI", "Prompt Automation"],
    theme: "blue",
    href: "https://masterymade.com",
    image: masteryMadeShot,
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
    title: "Drivman",
    client: "Sanyog Gupta",
    description: "E-commerce platform for car accessories, with floor mats matched to each car's exact brand and model.",
    tags: ["E-commerce", "Car Accessories"],
    theme: "lavender",
    href: "https://drivman.com",
    image: drivmanShot,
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
  {
    title: "Online Form",
    titleAccent: "India",
    client: "DigiCoders Technologies",
    description:
      "Centralised platform for government and public-sector forms, with automated form-filling agents, REST APIs on Django REST Framework and a GPT-powered chatbot that guides users through form selection.",
    tags: ["Django REST", "MySQL", "Redis", "GPT Chatbot"],
    theme: "lavender",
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
      "Tony took a fairly ambitious idea, a multi-agent AI assistant for our influencer platform, and turned it into something that actually works in production. He thinks in systems, communicates clearly across time zones and never left us guessing about where things stood.",
  },
  {
    name: "Bhawna Singh",
    client: "ColorLays",
    role: "Founder, ColorLays",
    quote:
      "I wanted the store to feel as handmade as the art itself, and Tony understood that from day one. The site is elegant, easy for me to manage, and my customers love browsing it.",
  },
  {
    name: "Emmanuel",
    client: "Street Link",
    role: "Street Link",
    quote:
      "Tony brought real rigour to our ML work. He built the pipelines end to end and made sure the reports coming in were processed reliably, which matters when the goal is getting help to people faster.",
  },
  {
    name: "Sanyog Gupta",
    client: "Drivman",
    role: "Drivman",
    quote:
      "Matching every mat to the exact car brand and model is not simple, but Tony made the catalogue feel effortless for our customers. Quick, dependable and always a step ahead.",
  },
  {
    name: "Anuj Mittal",
    client: "Ace Institute",
    role: "Ace Institute",
    quote:
      "The marketplace automation Tony set up saves our team hours of manual work every week. He listened carefully, delivered on time and was happy to refine things until they fit the way we work.",
  },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "End-to-end software, automation and AI integration projects for clients across e-commerce, education and public-sector platforms.",
  },
  {
    q: "What is your tech stack?",
    a: "Python, FastAPI, Django and Django REST Framework on the backend; MySQL, PostgreSQL, MongoDB, Redis and Firestore for data; AWS (Lambda, SQS, S3, AppSync), Docker, CI/CD and Git for delivery.",
  },
  {
    q: "Do you work with AI and LLMs?",
    a: "Yes: LLM integration (OpenAI GPT, Claude API), agentic AI workflows, prompt automation, EDA, model training and fine-tuning, and ML model deployment with BentoML.",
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
