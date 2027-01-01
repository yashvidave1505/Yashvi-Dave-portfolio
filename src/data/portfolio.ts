export type ProjectCategory =
  | "Artificial Intelligence"
  | "Full-Stack Web"
  | "Frontend Engineering";

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  duration: string;
  impact: { label: string; value: string }[];
  tags: string[];
  accent: string;
  wireframeType: "analytics" | "tokens" | "workflow" | "mobile";
  overview: string;
  challenge: string;
  solution: string[];
  deliverables: string[];
}

export interface HackathonItem {
  title: string;
  venue: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Yashvi Indravadan Dave",
    shortName: "Yashvi Dave",
    monogram: "YD",
    role: "Computer Engineering Student",
    location: "Anand, Gujarat",
    phone: "+91 9409402630",
    availability: "Open to Software & AI Internships",
    email: "yashvidave1505@gmail.com",
    headline:
      "Building full-stack web applications & local-first AI software.",
    subheadline:
      "Computer Engineering undergraduate interested in software development, full-stack web technologies, and applied Artificial Intelligence. Building project-based experience across web applications and AI concepts, with participation in national-level and developer hackathons.",
    bio: "Computer Engineering undergraduate at Madhuben and Bhanubhai Patel Institute of Technology (MBIT), CVM University, interested in software development, full-stack web technologies, and applied Artificial Intelligence. Building project-based experience across web applications and AI concepts, with participation in national-level and developer hackathons.",
    education: {
      institution: "Madhuben and Bhanubhai Patel Institute of Technology (MBIT)",
      degree: "B.Tech in Computer Engineering — CVM University",
      location: "Anand, Gujarat",
      graduation: "Expected Graduation: 2028",
      cgpa: "7.5 / 10",
    },
    interests: [
      {
        title: "Software Development",
        description:
          "Writing modular, type-safe code in C, C++, Java, Python, JavaScript, and TypeScript with clean tooling.",
      },
      {
        title: "Full-Stack Web Development",
        description:
          "Building end-to-end web apps with React.js, Node.js, Express.js, REST APIs, MongoDB, and MySQL.",
      },
      {
        title: "Artificial Intelligence",
        description:
          "Exploring local-first AI assistants, Ollama model integration, FastAPI backends, and RAG pipelines.",
      },
    ],
    interestTags: [
      "Software Development",
      "Full-Stack Web Development",
      "Artificial Intelligence",
      "Photography",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com", key: "github" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/yashvi-dave-098200317",
        key: "linkedin",
      },
      {
        label: "Email",
        href: "mailto:yashvidave1505@gmail.com",
        key: "email",
      },
    ] as const,
  },
  caseStudies: [
    {
      id: "aether-ai",
      index: "01",
      title: "AETHER AI",
      subtitle:
        "Local-first desktop AI assistant inspired by JARVIS and FRIDAY",
      category: "Artificial Intelligence",
      year: "2026",
      client: "Personal Flagship Project",
      role: "Full-Stack & AI Developer",
      duration: "In Progress",
      impact: [
        { label: "Architecture", value: "Local-First" },
        { label: "Backend", value: "FastAPI" },
        { label: "LLM Runtime", value: "Ollama" },
      ],
      tags: ["React", "TypeScript", "FastAPI", "Ollama"],
      accent: "#3b82f6",
      wireframeType: "analytics",
      overview:
        "Developing a local-first desktop AI assistant inspired by JARVIS and FRIDAY, focusing on intelligent assistance and local AI integration without cloud lock-in.",
      challenge:
        "Coordinating a responsive desktop web UI with low-latency local LLM inference and persistent local storage.",
      solution: [
        "Planned a modular architecture combining a React and TypeScript frontend with a Python-based FastAPI backend.",
        "Working on the application foundation and backend integration with Ollama for local model support.",
        "Using SQLite and Tailwind CSS + Vite for fast local persistence and clean dark-mode UI.",
      ],
      deliverables: [
        "React + TypeScript + Vite UI",
        "Python FastAPI Service",
        "Ollama Local Model Integration",
      ],
    },
    {
      id: "biznest",
      index: "02",
      title: "BizNest",
      subtitle:
        "Full-stack business management platform for small and micro businesses",
      category: "Full-Stack Web",
      year: "2025",
      client: "MERN Stack Application",
      role: "Full-Stack Developer",
      duration: "Project",
      impact: [
        { label: "Stack", value: "MERN" },
        { label: "Auth", value: "JWT" },
        { label: "Charts", value: "Recharts" },
      ],
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      accent: "#60a5fa",
      wireframeType: "workflow",
      overview:
        "Developed a business management application concept designed to help small and micro businesses manage daily operations from a unified dashboard.",
      challenge:
        "Small businesses often juggle spreadsheets for inventory, orders, expenses, and invoicing with no unified visibility.",
      solution: [
        "Designed the proposed system to support product, customer, order, expense, and invoice management.",
        "Planned business performance visualisation using Recharts and secure authentication using JWT.",
        "Structured RESTful APIs with Express.js, Mongoose, and Axios.",
      ],
      deliverables: [
        "Product, Order & Invoice Modules",
        "JWT Authentication & MongoDB Models",
        "Recharts Analytics Views",
      ],
    },
    {
      id: "nexusbiz",
      index: "03",
      title: "NexusBiz",
      subtitle:
        "Type-safe React & TypeScript frontend web application",
      category: "Frontend Engineering",
      year: "2025",
      client: "Frontend Architecture",
      role: "Frontend Developer",
      duration: "Project",
      impact: [
        { label: "Language", value: "TypeScript" },
        { label: "Bundler", value: "Vite" },
        { label: "Linting", value: "ESLint" },
      ],
      tags: ["React.js", "TypeScript", "Vite", "ESLint"],
      accent: "#38bdf8",
      wireframeType: "tokens",
      overview:
        "Built a frontend web application using React.js and TypeScript with Vite as the development and build tool.",
      challenge:
        "Ensuring predictable component interfaces and consistent code style as the frontend codebase scales.",
      solution: [
        "Built modular React components backed by strict TypeScript types.",
        "Configured Vite for fast HMR and optimized production bundles.",
        "Used ESLint to support code quality and maintain consistency across the codebase.",
      ],
      deliverables: [
        "React + TypeScript Component Tree",
        "Vite Build Configuration",
        "ESLint Code Quality Setup",
      ],
    },
  ] satisfies CaseStudy[],
  hackathons: [
    {
      title: "National-Level Hackathon",
      venue: "VIT Chennai",
      highlights: [
        "Worked on an AI-powered early warning system concept for predicting and preventing MSME business failure.",
        "Focused on identifying early indicators of business distress and supporting preventive decision-making.",
      ],
    },
    {
      title: "Devfolio Hackathon",
      venue: "JIET, Jodhpur",
      highlights: [
        "Explored a gesture-control solution for people with disabilities to improve accessibility.",
        "Worked on a gesture-based interaction concept for controlling devices and digital interfaces.",
      ],
    },
    {
      title: "36-Hour Hackathon",
      venue: "MBIT in Collaboration with IEEE",
      highlights: [
        "Participated in a 36-hour hackathon involving collaborative problem-solving, teamwork, and project development under time constraints.",
      ],
    },
  ] satisfies HackathonItem[],
  skillGroups: [
    {
      category: "Programming Languages",
      items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
    },
    {
      category: "Web Development",
      items: [
        "HTML5",
        "CSS3",
        "React.js",
        "Node.js",
        "Express.js",
        "PHP",
        "REST APIs",
      ],
    },
    {
      category: "Databases",
      items: ["MongoDB", "SQLite", "MySQL"],
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "VS Code", "Vite", "ESLint"],
    },
    {
      category: "AI / Emerging Technologies",
      items: ["Ollama", "FastAPI", "Retrieval-Augmented Generation (RAG)"],
    },
  ] satisfies SkillGroup[],
};
