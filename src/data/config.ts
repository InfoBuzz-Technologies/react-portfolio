// ============================================================
//  PORTFOLIO CONFIG — the ONLY file you need to edit!
//  Change the values below to make this portfolio your own.
// ============================================================

export const OWNER = {
  name: "Alex", // Your first name (shown in loader + HUD nav)
  location: "New York, USA",
  email: "hello@myportfolio.dev",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  resume: "#", // Link to your resume PDF
};

// Hero section
export const HERO = {
  word1: "Latin", // Large accent word (yellow)
  word2: "CODE", // Outline word with video fill
  word3: "Alex", // The top static line
  quote: "Building things that shouldn't suck, and making them suck less.",
};

// About / Journey section
export const ABOUT = {
  bio: "My journey started with tinkering on old laptops and building games. Today I build web apps, mobile tools, and the occasional weird experiment.",
  techCategories: {
    FRONTEND: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
    ],
    BACKEND: [
      "Node.js",
      "Python",
      "PostgreSQL",
      "Redis",
      "Docker",
      "REST APIs",
    ],
    MOBILE: [
      "Flutter",
      "Dart",
      "Kotlin",
      "Android SDK",
      "Firebase",
      "Supabase",
    ],
  },
};

// Services / Capabilities section — three big hover rows
export const SERVICES = [
  {
    id: "01",
    title: "Creative Web",
    img: "/services/web.jpeg",
    route: "/archive/web",
  },
  {
    id: "02",
    title: "Mobile Apps",
    img: "/services/mob.jpeg",
    route: "/archive/mobile",
  },
  {
    id: "03",
    title: "Systems & Tools",
    img: "/services/sys.jpeg",
    route: "/archive/systems",
  },
];

// ---- PROJECTS -------------------------------------------------------

// Featured projects shown in the 3D homepage matrix.
// `id` must match a folder name under /projects/[id] if you want a detail page.
export const FEATURED_PROJECTS = [
  {
    id: "alpha",
    description: "Project Alpha",
    imageUrl: "/projects/zero/zero.png",
    imageHint: "minimal white",
  },
  {
    id: "beta",
    description: "Project Beta",
    imageUrl: "/projects/zentry/zentry.png",
    imageHint: "dark brutalist",
  },
  {
    id: "gamma",
    description: "Project Gamma",
    imageUrl: "/projects/kolo/kolo.png",
    imageHint: "architectural",
  },
  {
    id: "delta",
    description: "Project Delta",
    imageUrl: "/projects/learnquest/learnquest.png",
    imageHint: "clean mobile",
  },
];

// Creative Web archive
export const WEB_PROJECTS = [
  {
    id: "01",
    name: "Portfolio Template",
    tags: ["Next.js", "TypeScript", "GSAP"],
    type: "Open Source",
    desc: "A cinematic portfolio starter with GSAP scroll animations and a WebGL project matrix.",
    img: "/services/web/genesis.jpeg",
    github: "https://github.com",
    live: "#",
  },
  {
    id: "02",
    name: "E-Commerce UI",
    tags: ["React", "Tailwind", "Framer Motion"],
    type: "Template",
    desc: "A high-fashion brutalist e-commerce template with fluid page transitions.",
    img: "/services/web/mono.jpeg",
    github: "https://github.com",
    live: "#",
  },
  {
    id: "03",
    name: "SaaS Dashboard",
    tags: ["Next.js", "TypeScript", "Charts"],
    type: "Template",
    desc: "A clean enterprise dashboard with real-time data visualisation components.",
    img: "/services/web/dash.jpeg",
    github: "https://github.com",
    live: "#",
  },
  {
    id: "04",
    name: "Blog Engine",
    tags: ["Next.js", "MDX", "SEO"],
    type: "Open Source",
    desc: "A minimal, fast blog engine with MDX support and perfect Lighthouse scores.",
    img: "/services/web/bloom.jpeg",
    github: "https://github.com",
    live: "#",
  },
];

// Mobile archive
export const MOBILE_PROJECTS = [
  {
    id: "01",
    name: "Study Buddy",
    tags: ["Flutter", "Dart", "AI"],
    type: "Application",
    desc: "An intelligent study companion delivering personalised micro-learning paths.",
    images: ["/projects/learnquest/learnquest.png"],
    github: "https://github.com",
    live: "#",
  },
  {
    id: "02",
    name: "Task Manager",
    tags: ["Flutter", "Offline-First", "Hive"],
    type: "Application",
    desc: "A fast, offline-first task manager with local storage and smooth animations.",
    images: ["/projects/kolo/kolo.png"],
    github: "https://github.com",
    live: "#",
  },
  {
    id: "03",
    name: "Chat App",
    tags: ["Flutter", "Sockets", "Firebase"],
    type: "Application",
    desc: "A real-time chat application with rooms, reactions, and native socket connections.",
    images: ["/projects/kolo/1.png"],
    github: "https://github.com",
    live: "#",
  },
];

// Systems & Utility archive
export const SYSTEMS_PROJECTS = [
  {
    id: "01",
    name: "CLI Toolkit",
    tags: ["Python", "Typer", "Rich"],
    type: "Utility",
    desc: "A collection of developer CLI tools for automating repetitive project setup tasks.",
    img: "/services/system/zen.jpeg",
    github: "https://github.com",
    live: "#",
  },
  {
    id: "02",
    name: "Web Scraper",
    tags: ["Python", "BeautifulSoup", "Pandas"],
    type: "Script",
    desc: "A configurable web scraper that exports structured data to CSV and JSON formats.",
    img: "/services/system/flash.jpeg",
    github: "https://github.com",
    live: "#",
  },
  {
    id: "03",
    name: "Quiz Engine",
    tags: ["Node.js", "TypeScript", "Logic"],
    type: "System",
    desc: "A branching-logic quiz system with dynamic scoring and shareable result links.",
    img: "/services/system/person.jpeg",
    github: "https://github.com",
    live: "#",
  },
];
