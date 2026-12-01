import {
  Code2,
  Server,
  Layout,
  Cloud,
  Wrench,
  Brain,
  Layers,
  Terminal,
  Shield,
  FolderKanban,
} from "lucide-react";

export const SKILL_CATEGORIES = [
  {
    category: "Software Engineering",
    icon: Layers,
    items: [
      "Java Spring Boot",
      "Microservices Architecture",
      "Software Architecture",
      "API Integration",
      "Agile and Scrum",
    ],
  },
  {
    category: "Backend and APIs",
    icon: Server,
    items: [
      "Django",
      "DRF",
      "FastAPI",
      "Laravel",
      "REST API Design",
      "JWT / OAuth2",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    category: "Frontend",
    icon: Layout,
    items: [
      "React",
      "Next.js",
      "Node.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    category: "Linux and Systems Administration",
    icon: Terminal,
    items: [
      "Linux Administration",
      "Command Line",
      "Server Setup",
      "User and Access Management",
    ],
  },
  {
    category: "Networking and Security",
    icon: Shield,
    items: [
      "LAN / WAN",
      "TCP / IP",
      "Wireshark Packet Analysis",
      "Network Troubleshooting",
      "Secure Configuration",
    ],
  },
  {
    category: "Cloud and DevOps",
    icon: Cloud,
    items: [
      "AWS",
      "Yegara.com Hosting",
      "Vercel",
      "Render",
      "Netlify",
      "Git",
      "CI/CD",
      "Production Deployment",
    ],
  },
  {
    category: "ERP, School Systems and Administration",
    icon: FolderKanban,
    items: [
      "ERP Fleet and Maintenance Modules",
      "E-School Management System (Super Admin)",
      "Workflow Automation",
      "Linux and Wireshark Projects",
    ],
  },
  {
    category: "AI Integration",
    icon: Brain,
    items: [
      "LLM API Integration",
      "RAG and Persistent-Memory Assistants",
      "ML Model Deployment",
    ],
  },
  {
    category: "Languages",
    icon: Code2,
    items: ["Python", "PHP", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
  },
  {
    category: "Testing and Monitoring",
    icon: Wrench,
    items: [
      "Pytest",
      "UnitTest",
      "Postman",
      "Logging and Monitoring",
    ],
  },
];

/** Flat list for marquee / highlights on home */
export const HIGHLIGHT_SKILLS = [
  "Java Spring Boot",
  "Python",
  "Django",
  "FastAPI",
  "Laravel",
  "REST API",
  "PostgreSQL",
  "MySQL",
  "React",
  "Next.js",
  "TypeScript",
  "Linux",
  "Wireshark",
  "AWS",
  "RAG & LLM APIs",
  "Git & CI/CD",
];
