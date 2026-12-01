import {
  Truck,
  Network,
  Terminal,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import djangoGeminiImg from "@/assets/projects_img/Django gemini screenshoot.jpg";
import skillSwapImg from "@/assets/projects_img/skill-swap.png";
import smartTaskAiImg from "@/assets/projects_img/smart-task-ai.jpg";
import attendanceSystemImg from "@/assets/projects_img/attendance-management-system.jpg";
import olaTradingLogo from "@/assets/projects_img/ola-trading-logo.jpg";

export const PROJECTS = [
  {
    title: "ERP Fleet and Maintenance System (Oromia Seed Enterprise)",
    description:
      "Internal ERP modules replacing a spreadsheet-based process for tracking vehicles, fleet operations, and maintenance schedules across backend and frontend.",
    placeholder: {
      icon: Truck,
      label: "Enterprise ERP · OSE",
    },
    github: "https://github.com/Eliyas47",
    tags: ["Django", "PostgreSQL", "Workflow Automation"],
    featured: false,
  },
  {
    title: "E-School Management Systems (Ola Trading PLC)",
    description:
      "Two production E-school platforms (Addis Ethio-Harvard and School of Success) maintained and deployed as super administrator — managing accounts, roles, access control, updates, and ongoing support for school staff and users.",
    placeholder: {
      logo: olaTradingLogo,
      label: "Production Admin · Ola Trading PLC",
    },
    github: "https://github.com/Eliyas47",
    liveLinks: [
      { label: "Addis Ethio-Harvard", url: "https://addis-ethioharvard.com/" },
      { label: "School of Success", url: "https://school-of-success.com/" },
    ],
    tags: ["Deployment", "Administration", "Maintenance"],
    featured: true,
  },
  {
    title: "SmartTasker AI",
    description:
      "Production-oriented task management web application built with Django, combining task CRUD, recurring workflows, CSV/JSON analytics exports, audit history, and a rule-based AI suggestion engine that scores and surfaces high-impact work.",
    image: smartTaskAiImg,
    github: "https://github.com/Eliyas47/Smart-task-ai",
    tags: ["Django", "Python", "AI Scoring", "Analytics", "Docker"],
    featured: true,
  },
  {
    title: "Contextual AI Assistant Platform (RAG)",
    description:
      "Context-aware AI assistant with persistent conversation memory, user authentication, third-party API integration, and a RAG pipeline that keeps answers grounded.",
    image: djangoGeminiImg,
    github: "https://github.com/Eliyas47",
    tags: ["FastAPI", "PostgreSQL", "JWT", "RAG"],
    featured: true,
  },
  {
    title: "Skill Swap",
    description:
      "Microlearning platform featuring a token-based skill exchange economy and an AI layer that suggests learner matches for peer-to-peer knowledge sharing.",
    image: skillSwapImg,
    github: "https://github.com/Eliyas47/Skill-swap-monorepo-project",
    tags: ["Django", "DRF", "PostgreSQL", "React", "LLM API"],
    featured: true,
  },
  {
    title: "Attendance Management System (Ethio-Harvard)",
    description:
      "Web system built for a high school to replace manual attendance — enabling teachers and admins to record, edit, and report on daily student attendance.",
    image: attendanceSystemImg,
    github: "https://github.com/Eliyas47/Attendance_Management_system",
    tags: ["Laravel", "PHP", "MySQL"],
    featured: false,
  },
  {
    title: "Network Traffic Analysis Lab (Linux and Wireshark)",
    description:
      "Captured and analysed live network traffic on Linux with Wireshark, filtering by protocol (TCP, HTTP, DNS) to troubleshoot connectivity and spot abnormal traffic.",
    placeholder: {
      icon: Network,
      label: "Packet Analysis · TCP/IP",
    },
    github: "https://github.com/Eliyas47",
    tags: ["Linux", "Wireshark", "TCP/IP"],
    featured: false,
  },
  {
    title: "Linux Server Setup and Administration Lab",
    description:
      "Set up and administered Linux server environments for hosting applications — managing users, permissions, system services, and secure configuration.",
    placeholder: {
      icon: Terminal,
      label: "Linux SysAdmin · Hardening",
    },
    github: "https://github.com/Eliyas47",
    tags: ["Linux", "Command Line", "Security Hardening"],
    featured: false,
  },
  {
    title: "Medical Availability and Expiry Date Tracker",
    description:
      "Inventory tracking backend and API for monitoring medical supply stock and expiry dates, automatically flagging low-stock or near-expiry items.",
    placeholder: {
      icon: HeartPulse,
      label: "Healthcare Inventory API",
    },
    github: "https://github.com/Eliyas47/Medicine-availability-and-expiry-tracker",
    tags: ["Django", "PostgreSQL", "REST API"],
    featured: false,
  },
  {
    title: "Image Captioning in Afaan Oromo",
    description:
      "Deep learning CNN + Transformer pipeline designed to generate descriptive image captions in Afaan Oromo, a low-resource language.",
    placeholder: {
      icon: Sparkles,
      label: "Deep Learning · NLP",
    },
    github: "https://github.com/Eliyas47",
    tags: ["Python", "Deep Learning", "CNN + Transformer"],
    featured: false,
  },
];
