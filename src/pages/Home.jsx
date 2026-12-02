import SkillMarquee from "@/components/SkillMarquee";
import AnimatedHeroSubtitle from "@/components/AnimatedHeroSubtitle";
import UniversityImage from "@/components/UniversityImage";
import AiIntegrationWatermark from "@/components/AiIntegrationSymbol";
import HeroParticleNetwork from "@/components/HeroParticleNetwork";
import SectionLinedAnimation from "@/components/SectionLinedAnimation";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  MessageCircle,
  Copy,
  Check,
  FileDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Mail,
  ExternalLink,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import cvPdf from "@/assets/files/cv_pdf/Eliyas_Siyum_Resume.pdf";
import profilePortrait from "@/assets/profile/Eliyas Siyum profile.png";
import graduationPortrait from "@/assets/profile/graduation-portrait.jpg";
import astuCampusImg from "@/assets/education/astu.jpg";
import odaBisilBanner from "@/assets/education/oda-bisil-banner.jpg";
import ejajiBanner from "@/assets/education/ejaji-banner.jpg";
import { CONTACT_INFO, OFFICE_HOURS } from "@/config/contact";
import { useNavigation } from "../context/NavigationContext";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCES } from "@/data/experience";

const fetcher = (url) => fetch(url).then((res) => res.json());

const SPOKEN_LANGUAGES = [
  { name: "Afaan Oromo", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Amharic", level: "Fluent" },
];

const ACHIEVEMENTS = [
  {
    code: "ASTU · 2026",
    title: "Graduated with Distinction",
    metric: "CGPA 3.33 · Major GPA 3.47",
    detail:
      "Completed the BSc in Software Engineering at Adama Science and Technology University with Distinction.",
  },
  {
    code: "NATIONAL EXAM",
    title: "National Exit Exam",
    metric: "71.25% Score",
    detail:
      "Passed Ethiopia's national Software Engineering exit examination with a strong score across core systems subjects.",
  },
  {
    code: "ALGORITHMS",
    title: "500+ Problems Solved",
    metric: "LeetCode & Codeforces",
    detail:
      "Consistent practice in data structures, algorithms, and complexity optimization across competitive programming platforms.",
    href: CONTACT_INFO.leetcode,
    linkLabel: "leetcode.com/u/Eliyas23",
  },
  {
    code: "SECONDARY & PRIMARY",
    title: "Ejaji & Oda Bisil Honors",
    metric: "97.67% Gr 9 · 97.5% Gr 11 · 475/700",
    detail:
      "1st in class at Ejaji Secondary School (Gr 9 avg 97.67/100, Gr 10 avg 96.29/100, Matric 3.75/4.0), 2nd in class & cohort at Oda Bisil (Gr 11 avg 97.5/100, Gr 12 avg 93.5/100, Entrance 475/700), and 83/100 Grade 8 Ministry Certificate at Jato Dirki Primary School.",
  },
];

const LinedSection = ({ id, elevated = false, seed = 1, children }) => {
  const sectionRef = useRef(null);
  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-hidden scroll-mt-20 py-16 sm:py-28 ${elevated
          ? "bg-[var(--color-bg-elevated)] border-y border-[var(--color-border)]"
          : ""
        }`}
    >
      <SectionLinedAnimation containerRef={sectionRef} seed={seed} />
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
};

const SectionHeader = ({ label, title, to, linkLabel, className = "mb-10 sm:mb-12" }) => (
  <div
    className={`relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--color-border)] ${className}`}
  >
    <span
      aria-hidden="true"
      className="absolute left-0 -bottom-[1px] h-[2px] w-20 bg-[var(--color-accent)]"
    />
    <div>
      <p className="section-label">{label}</p>
      <h2 className="font-editorial text-3xl sm:text-4xl font-semibold theme-text">
        {title}
      </h2>
    </div>
    {to && (
      <Link
        to={to}
        className="inline-flex items-center gap-1.5 text-sm font-medium editorial-link shrink-0"
      >
        {linkLabel}
        <ArrowRight className="w-4 h-4" />
      </Link>
    )}
  </div>
);

const Home = () => {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef(null);
  const { setActivePath } = useNavigation();
  const email = CONTACT_INFO.email;
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`;

  const showcaseProjects = PROJECTS.slice(0, 6);
  const additionalProjects = PROJECTS.slice(6);

  const { data: githubData } = useSWR(
    "https://api.github.com/users/Eliyas47",
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  const displayRepos =
    githubData?.public_repos >= 5
      ? `${Math.floor(githubData.public_repos / 5) * 5}+`
      : String(githubData?.public_repos ?? "25+");

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleEmailClick = (e) => {
    if (window.innerWidth <= 640) {
      window.location.href = `mailto:${email}`;
      e.preventDefault();
    } else {
      copyToClipboard();
    }
  };

  useEffect(() => {
    const sectionMap = {
      home: "/",
      about: "/#about",
      skills: "/#skills",
      experience: "/#experience",
      projects: "/#projects",
      education: "/#education",
      achievements: "/#achievements",
      contact: "/#contact",
    };

    const observed = Object.keys(sectionMap)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!observed.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActivePath(sectionMap[visible.target.id]);
      },
      { threshold: 0.2, rootMargin: "-15% 0px -50% 0px" }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActivePath]);

  return (
    <div className="w-full">
      {/* ─── Hero Section ─── */}
      <section
        id="home"
        ref={heroRef}
        className="relative overflow-hidden scroll-mt-16 pt-24 sm:pt-36 pb-16 sm:pb-28"
      >
        <HeroParticleNetwork containerRef={heroRef} />

        {/* Subtle editorial AI integration symbol watermark in hero background */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-12 top-16 sm:right-6 sm:top-20 z-0 opacity-[0.045]"
        >
          <AiIntegrationWatermark className="w-64 h-64 sm:w-80 sm:h-80 theme-primary" />
        </div>

        <motion.div
          className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-start sm:items-center gap-2.5 font-mono-meta text-xs uppercase tracking-[0.2em] theme-text-subtle mb-6 sm:mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] mt-1 sm:mt-0 shrink-0" />
            <span>Addis Ababa, Ethiopia · Software Engineer</span>
          </div>

          <div className="grid md:grid-cols-[1.35fr,0.65fr] gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="hero-name text-4xl sm:text-6xl lg:text-[4.25rem] mb-4">
                Eliyas Siyum Biratu
              </h1>

              <div className="mb-6">
                <AnimatedHeroSubtitle />
              </div>

              <p className="theme-text-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-5">
                BSc Software Engineering graduate (Distinction, 2026) building backend
                systems and REST APIs with Java Spring Boot, Django, FastAPI, and Laravel,
                alongside React and Next.js interfaces, Linux systems, and network security.
              </p>

              <p className="font-editorial italic theme-text-subtle text-base sm:text-lg mb-8">
                &ldquo;I like building things people actually use.&rdquo;
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-6 sm:mb-7">
                <a
                  href={cvPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm justify-center whitespace-nowrap px-3 sm:px-5"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>Download CV</span>
                </a>
                <a
                  href="#projects"
                  className="btn-secondary text-sm justify-center whitespace-nowrap px-3 sm:px-5"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href="#contact"
                  className="col-span-2 sm:col-span-1 inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 text-sm font-medium editorial-link"
                >
                  <Mail className="w-4 h-4" />
                  Contact Me
                </a>
              </div>

              <button
                onClick={handleEmailClick}
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-mono-meta theme-text-muted hover:theme-text transition-colors"
                aria-label={`Copy email: ${email}`}
              >
                <span>{email}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 theme-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            </div>

            {/* Framed studio portrait */}
            <div className="w-full max-w-[260px] sm:max-w-[290px] mx-auto md:mx-0 md:ml-auto">
              <div className="overflow-hidden rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)]">
                <img
                  src={profilePortrait}
                  alt="Eliyas Siyum Biratu"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle">
                <span>BSc SWE · Distinction</span>
                <span>ASTU &apos;26</span>
              </div>
            </div>
          </div>

          {/* Hairline-divided metrics ledger */}
          <div className="mt-12 sm:mt-16 border-y border-[var(--color-border)] grid grid-cols-2 sm:grid-cols-4 sm:divide-x divide-[var(--color-border)]">
            {[
              { href: CONTACT_INFO.github, icon: Github, value: displayRepos, label: "GitHub Repositories" },
              { href: CONTACT_INFO.leetcode, icon: Code2, value: "500+", label: "LeetCode & Codeforces" },
              { href: CONTACT_INFO.linkedin, icon: Linkedin, value: "LinkedIn", label: "Professional Profile" },
              { href: whatsappLink, icon: MessageCircle, value: "WhatsApp", label: "Direct Contact" },
            ].map((stat, idx) => (
              <a
                key={stat.label}
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group py-4 sm:py-5 px-3 sm:px-5 flex items-center justify-between gap-2 hover:bg-[var(--color-accent-soft)] transition-colors ${idx < 2 ? "border-b sm:border-b-0 border-[var(--color-border)]" : ""
                  } ${idx % 2 === 0 ? "border-r sm:border-r-0 border-[var(--color-border)]" : ""}`}
              >
                <div>
                  <span className="block font-editorial text-xl sm:text-2xl font-semibold theme-text">
                    {stat.value}
                  </span>
                  <span className="block text-xs theme-text-subtle mt-0.5">
                    {stat.label}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 theme-text-subtle group-hover:theme-accent transition-colors shrink-0" />
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ─── Technology Ticker ─── */}
      <div className="border-y border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
        <SkillMarquee />
      </div>

      {/* ─── 01 / About Section ─── */}
      <LinedSection id="about" seed={1}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            label="01 · About Me"
            title="Engineering background & philosophy"
            to="/about"
            linkLabel="Full profile"
          />

          <div className="grid lg:grid-cols-[1.5fr,0.9fr] gap-12 lg:gap-16 items-start">
            <div className="min-w-0 border-l-2 border-[var(--color-accent)] pl-4 sm:pl-6 space-y-5 theme-text-muted text-base leading-relaxed">
              <p>
                I am a Software Engineer (BSc Software Engineering, Distinction, 2026)
                focused on building backend systems and REST APIs with Java Spring Boot,
                Django, FastAPI, and Laravel, alongside React and Next.js interfaces.
              </p>
              <p>
                I design with microservices and sound software architecture in mind,
                integrate third-party APIs, and work within Agile and Scrum workflows.
                Currently serving as Super Administrator at Ola Trading PLC, I deploy
                and maintain production applications, building on prior ERP and network
                security internships at Oromia Seed Enterprise and INSA Ethiopia.
              </p>
              <p>
                My engineering foundation combines hands-on Linux server administration
                and Wireshark packet analysis with over 500 solved algorithmic problems
                across LeetCode and Codeforces.
              </p>
            </div>

            <div className="space-y-8 border-t lg:border-t-0 lg:border-l border-[var(--color-border)] pt-8 lg:pt-0 lg:pl-10">
              <div>
                <h3 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-3">
                  Languages
                </h3>
                <div className="min-w-0 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                  {SPOKEN_LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="py-2.5 flex items-center justify-between text-sm"
                    >
                      <span className="theme-text font-medium">{lang.name}</span>
                      <span className="font-mono-meta text-xs theme-primary">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-2">
                  Base &amp; Focus
                </h3>
                <p className="text-sm theme-text-muted leading-relaxed">
                  Addis Ababa, Ethiopia · Backend Systems, Microservices, Linux
                  Administration, and Network Security.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </LinedSection>

      {/* ─── 02 / Skills Section ─── */}
      <LinedSection id="skills" elevated seed={2}>
        <SectionHeader
          label="02 · Core Skills"
          title={`Technical capabilities across ${SKILL_CATEGORIES.length} domains`}
          to="/skills"
          linkLabel="Dedicated skills view"
          className="mb-8 sm:mb-10"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 sm:gap-y-10">
          {SKILL_CATEGORIES.map((group, index) => {
            const Icon = group.icon;
            const num = String(index + 1).padStart(2, "0");
            return (
              <div
                key={group.category}
                className="border-t-2 border-[var(--color-border-strong)] hover:border-[var(--color-accent)] pt-5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 theme-accent shrink-0" />
                    <h3 className="text-base font-semibold theme-text">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono-meta text-xs theme-text-subtle">
                    {num}
                  </span>
                </div>
                <p className="text-sm theme-text-muted leading-relaxed">
                  {group.items.join(" · ")}
                </p>
              </div>
            );
          })}
        </div>
      </LinedSection>

      {/* ─── 03 / Experience Section ─── */}
      <LinedSection id="experience" seed={3}>
        <SectionHeader
          label="03 · Experience"
          title="Production systems & internships"
          to="/experience"
          linkLabel="Full experience details"
        />

        <div className="relative border-l-2 border-[var(--color-border-strong)] pl-6 sm:pl-9 space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={`${exp.title}-${exp.company}`}
              className="relative pb-10 border-b border-[var(--color-border)] last:border-b-0 last:pb-0 grid md:grid-cols-[270px,1fr] gap-6 md:gap-12 items-start"
            >
              {/* Timeline node on the vertical spine */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[43px] top-1.5 w-3 h-3 rounded-full ring-4 ring-[var(--color-bg)] ${idx === 0
                    ? "bg-[var(--color-accent)]"
                    : "bg-[var(--color-primary)]"
                  }`}
              />

              <div className="flex items-start gap-3.5">
                {exp.logo && (
                  <div className="w-11 h-11 rounded bg-white border border-[var(--color-border)] p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-base theme-text">
                    {exp.company}
                  </p>
                  <p className="font-mono-meta text-xs theme-accent mt-1">
                    {exp.period && exp.period !== exp.type
                      ? `${exp.period} · ${exp.type}`
                      : exp.period || exp.type}
                  </p>
                  <p className="font-mono-meta text-xs theme-text-subtle mt-1">
                    {exp.location}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-editorial text-2xl font-semibold theme-text mb-4">
                  {exp.title}
                </h3>
                <ul className="space-y-2.5 theme-text-muted text-sm sm:text-[15px] leading-relaxed">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="theme-accent mt-1.5 text-[10px] shrink-0">
                        ■
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {exp.links?.length > 0 && (
                  <div className="flex flex-wrap gap-5 mt-5 pt-4 border-t border-[var(--color-border)]">
                    {exp.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono-meta editorial-link"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </LinedSection>

      {/* ─── 04 / Projects Section ─── */}
      <LinedSection id="projects" elevated seed={4}>
        <SectionHeader
          label="04 · Projects"
          title="Selected systems & applications"
          to="/projects"
          linkLabel={`View all ${PROJECTS.length} projects`}
        />

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-12">
          {showcaseProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group flex flex-col"
            >
              <div className="overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] mb-4">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-52 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-52 flex flex-col items-center justify-center gap-3 bg-[var(--color-surface)]">
                    {project.placeholder?.logo ? (
                      <div className="w-20 h-20 rounded-md bg-white border border-[var(--color-border)] p-2 flex items-center justify-center">
                        <img
                          src={project.placeholder.logo}
                          alt={project.title}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      project.placeholder?.icon && (
                        <div className="w-12 h-12 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] flex items-center justify-center">
                          <project.placeholder.icon className="w-6 h-6 theme-primary" />
                        </div>
                      )
                    )}
                    <span className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle">
                      {project.placeholder?.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline gap-2.5 mb-1.5">
                <span className="font-mono-meta text-xs theme-accent shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold theme-text">
                  {project.title}
                </h3>
              </div>

              <p className="theme-text-muted text-sm leading-relaxed mb-3 flex-grow">
                {project.description}
              </p>

              <p className="font-mono-meta text-xs theme-text-subtle mb-3">
                {project.tags.join(" · ")}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2.5 border-t border-[var(--color-border)]">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium theme-text-muted hover:theme-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
                {project.liveLinks?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium editorial-link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <div className="mt-16 pt-10 border-t border-[var(--color-border-strong)]">
            <h3 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-6">
              Systems, Networking &amp; Research Projects
            </h3>
            <div className="min-w-0 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {additionalProjects.map((project, idx) => (
                <div
                  key={project.title}
                  className="py-5 grid md:grid-cols-[1.1fr,1.4fr,auto] gap-3 md:gap-8 items-center"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-meta text-xs theme-accent shrink-0">
                      {String(showcaseProjects.length + idx + 1).padStart(2, "0")}
                    </span>
                    <h4 className="font-semibold text-base theme-text">
                      {project.title}
                    </h4>
                  </div>
                  <div>
                    <p className="text-sm theme-text-muted leading-relaxed">
                      {project.description}
                    </p>
                    <p className="font-mono-meta text-xs theme-text-subtle mt-1">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium editorial-link justify-self-start md:justify-self-end"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Repo</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </LinedSection>

      {/* ─── 05 / Education Section ─── */}
      <LinedSection id="education" seed={5}>
        <SectionHeader
          label="05 · Education"
          title="Academic formation"
          to="/education"
          linkLabel="Full education page"
        />

        <div className="grid lg:grid-cols-[1.1fr,1fr] gap-10 lg:gap-14 items-start">
          <div className="min-w-0">
            <div className="border border-[var(--color-border)] rounded-md overflow-hidden mb-6">
              <UniversityImage
                src={astuCampusImg}
                alt="Adama Science and Technology University"
              />
            </div>
            <div className="border-t-2 border-[var(--color-accent)] pt-5">
              <p className="font-mono-meta text-xs uppercase tracking-wider theme-accent mb-1.5">
                Graduated 2026 · Distinction
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold theme-text mb-1">
                BSc, Software Engineering
              </h3>
              <p className="text-sm font-medium theme-primary mb-4">
                Adama Science and Technology University (ASTU) · Adama, Ethiopia
              </p>
              <p className="text-sm theme-text-muted leading-relaxed mb-4">
                Graduated with Distinction in 2026 with a focus on backend systems,
                databases, networking, and AI/ML.
              </p>
              <p className="font-mono-meta text-xs theme-text pt-3 border-t border-[var(--color-border)]">
                CGPA 3.33 · Major GPA 3.47 · National Exit Exam 71.25%
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-10">
            {/* Oda Bisil Secondary School (Grades 11–12) */}
            <div className="min-w-0">
              <div className="border border-[var(--color-border)] rounded-md overflow-hidden mb-5">
                <UniversityImage
                  src={odaBisilBanner}
                  alt="Oda Bisil Secondary School — Grades 11–12"
                  isGraphicBanner
                />
              </div>
              <div className="border-t-2 border-[var(--color-primary)] pt-4">
                <p className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-1">
                  Preparatory · Grades 11–12
                </p>
                <h3 className="font-editorial text-2xl font-semibold theme-text mb-3">
                  Oda Bisil Secondary School
                </h3>
                <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] text-sm">
                  <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="theme-text-muted">Grade 11 (2nd in Class &amp; Gr 11–12)</span>
                    <span className="font-mono-meta theme-text font-medium">97.5 / 100</span>
                  </div>
                  <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="theme-text-muted">Grade 12 (2nd in Class &amp; Gr 11–12)</span>
                    <span className="font-mono-meta theme-text font-medium">93.5 / 100</span>
                  </div>
                  <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="theme-text-muted">University Entrance Exam</span>
                    <span className="font-mono-meta theme-text font-medium">475 / 700</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ejaji Secondary School (Grades 9–10) */}
            <div className="min-w-0">
              <div className="border border-[var(--color-border)] rounded-md overflow-hidden mb-5">
                <UniversityImage
                  src={ejajiBanner}
                  alt="Ejaji Secondary School — Grades 9–10"
                  isGraphicBanner
                />
              </div>
              <div className="border-t-2 border-[var(--color-primary)] pt-4">
                <p className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-1">
                  Secondary · Grades 9–10
                </p>
                <h3 className="font-editorial text-2xl font-semibold theme-text mb-3">
                  Ejaji Secondary School
                </h3>
                <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] text-sm">
                  <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="theme-text-muted">Grade 9 (1st in Class · 3rd in Gr 9–10)</span>
                    <span className="font-mono-meta theme-text font-medium">97.67 / 100</span>
                  </div>
                  <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="theme-text-muted">Grade 10 (1st in Class · 2nd in Gr 9–10)</span>
                    <span className="font-mono-meta theme-text font-medium">96.29 / 100</span>
                  </div>
                  <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="theme-text-muted">Grade 10 MoE Matric Certificate</span>
                    <span className="font-mono-meta theme-text font-medium">3.75 / 4.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Jato Dirki Primary School (Grades 1–8) */}
            <div className="border-t-2 border-[var(--color-border-strong)] pt-4">
              <p className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-1">
                Primary School · Grades 1–8
              </p>
              <h3 className="font-editorial text-xl font-semibold theme-text mb-3">
                Jato Dirki Primary School
              </h3>
              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] text-sm">
                <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="theme-text-muted">Grade 8 Ministry Certificate</span>
                  <span className="font-mono-meta theme-text font-medium">83 / 100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LinedSection>

      {/* ─── 06 / Achievements & Credentials Section ─── */}
      <LinedSection id="achievements" elevated seed={6}>
        <SectionHeader
          label="06 · Achievements & Credentials"
          title="Verified academic & technical milestones"
          to="/certificates"
          linkLabel="View certificate record"
        />

        <div className="grid lg:grid-cols-[260px,1fr] gap-10 lg:gap-14 items-start">
          <div className="w-full max-w-[260px] mx-auto lg:mx-0">
            <div className="overflow-hidden rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
              <img
                src={graduationPortrait}
                alt="Eliyas Siyum Biratu — ASTU Graduation 2026"
                className="w-full aspect-[3/4] object-cover object-top"
                loading="lazy"
              />
            </div>
            <p className="mt-2.5 font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle text-center lg:text-left">
              ASTU · Class of 2026 · Distinction
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="border-t-2 border-[var(--color-primary)] hover:border-[var(--color-accent)] pt-5 flex flex-col transition-colors"
              >
                <span className="font-mono-meta text-[11px] uppercase tracking-wider theme-accent mb-2">
                  {item.code}
                </span>
                <h3 className="font-editorial text-xl font-semibold theme-text mb-1">
                  {item.title}
                </h3>
                <p className="font-mono-meta text-xs theme-primary font-medium mb-3">
                  {item.metric}
                </p>
                <p className="text-sm theme-text-muted leading-relaxed flex-grow">
                  {item.detail}
                </p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono-meta editorial-link mt-4"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </LinedSection>

      {/* ─── 07 / Contact Section ─── */}
      <LinedSection id="contact" seed={7}>
        <div className="grid lg:grid-cols-[1.2fr,1fr] gap-12 lg:gap-16 items-start">
          <div className="min-w-0">
            <p className="section-label">07 · Contact</p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold theme-text mb-4">
              Let&apos;s build reliable software together.
            </h2>
            <p className="theme-text-muted text-base leading-relaxed max-w-xl mb-8 border-l-2 border-[var(--color-accent)] pl-4">
              Open to backend and full-stack software engineering roles, systems
              administration, and engineering collaborations in Addis Ababa or remotely.
              References available on request.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/contact" className="btn-accent text-sm">
                Send a Message
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <FileDown className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>

          <div className="min-w-0 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            <div className="py-3.5 flex items-center gap-3">
              <Phone className="w-4 h-4 theme-accent shrink-0" />
              <div>
                <span className="block font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle">
                  Phone
                </span>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="text-sm theme-text hover:theme-accent transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="py-3.5 flex items-center gap-3">
              <Mail className="w-4 h-4 theme-accent shrink-0" />
              <div className="min-w-0">
                <span className="block font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle">
                  Email
                </span>
                <a
                  href={`mailto:${email}`}
                  className="text-sm theme-text hover:theme-accent transition-colors break-all"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="py-3.5 flex items-center gap-3">
              <MapPin className="w-4 h-4 theme-accent shrink-0" />
              <div>
                <span className="block font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle">
                  Location &amp; Hours
                </span>
                <p className="text-sm theme-text">
                  {CONTACT_INFO.location} · {OFFICE_HOURS.weekday}
                </p>
              </div>
            </div>

            <div className="py-3.5 flex flex-wrap items-center gap-5 text-xs font-mono-meta">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                GitHub
              </a>
              <a
                href={CONTACT_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                LeetCode
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                LinkedIn
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </LinedSection>
    </div>
  );
};

export default Home;
