import olaTradingLogo from "@/assets/projects_img/ola-trading-logo.jpg";
import insaLogo from "@/assets/projects_img/insa-logo.png";

export const EXPERIENCES = [
  {
    title: "Software and IT Professional (Super Administrator)",
    company: "Ola Trading PLC",
    logo: olaTradingLogo,
    location: "Addis Ababa, Ethiopia",
    period: "Present",
    type: "Full-Time",
    description: [
      "Design, develop, and maintain software solutions supporting day-to-day trading operations.",
      "Administer and maintain both E-school platforms for Ola Trading's partner schools (Addis Ethio-Harvard and School of Success), overseeing user accounts, role-based access control, configuration, and production deployments.",
      "Manage enterprise IT systems, networks, and hardware while providing technical support across staff operations.",
    ],
    links: [
      { label: "addis-ethioharvard.com", url: "https://addis-ethioharvard.com/" },
      { label: "school-of-success.com", url: "https://school-of-success.com/" },
    ],
  },
  {
    title: "Full Stack Development and Networking Intern",
    company: "Oromia Seed Enterprise (OSE)",
    location: "Ethiopia",
    period: "Internship",
    type: "Internship",
    description: [
      "Built and maintained internal ERP modules for tracking fleet operations and maintenance schedules using Django and PostgreSQL across backend and frontend.",
      "Assisted with enterprise networking tasks and day-to-day internal systems support.",
    ],
  },
  {
    title: "Network Installation, Infrastructure and Security Intern",
    company: "Information Network Security Administration (INSA), Ethiopia",
    logo: insaLogo,
    location: "Addis Ababa, Ethiopia",
    period: "Internship",
    type: "Internship",
    description: [
      "Installed and configured LAN/WAN infrastructure and troubleshot connectivity within a national, security-focused environment.",
      "Executed hands-on network security operations, including traffic monitoring, packet analysis, and secure configuration under strict confidentiality standards.",
    ],
  },
];
