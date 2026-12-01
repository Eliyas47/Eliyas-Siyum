import { Link } from "react-router-dom";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import ExpandableSection from "@/components/ExpandableSection";
import { profilePhoto as profileImg } from "@/components/ProfileAvatar";
import cvPdf from "@/assets/files/cv_pdf/Eliyas_Siyum_Resume.pdf";

const achievements = [
  {
    label: "Core Stack",
    title: "Backend & APIs",
    description: "Spring Boot, Django, FastAPI, Laravel",
  },
  {
    label: "Track Record",
    title: "Production & Internships",
    description: "Ola Trading PLC, OSE & INSA Ethiopia",
  },
  {
    label: "Academic",
    title: "Distinction · 2026",
    description: "CGPA 3.33 · Major 3.47 · Exit Exam 71.25%",
  },
  {
    label: "Algorithms",
    title: "500+ Problems Solved",
    description: "LeetCode & Codeforces · 10+ Projects",
  },
];

const interests = [
  "Backend Engineering & REST APIs",
  "Microservices & Software Architecture",
  "AI Integration & RAG",
  "Linux & Network Security",
  "Cloud & CI/CD",
  "Agile & Scrum",
];

const languages = [
  { name: "Afaan Oromo", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Amharic", level: "Fluent" },
];

const About = () => {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-24">
      <ScrollAnimation>
        <p className="section-label">About</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-2">
          Eliyas Siyum Biratu
        </h1>
        <p className="font-editorial italic theme-text-subtle text-base">
          &ldquo;I like building things people actually use.&rdquo;
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-[300px,1fr] gap-8 md:gap-12 mt-8 pt-8 border-t border-[var(--color-border)] items-start">
        <ScrollAnimation>
          <div className="aspect-square max-w-[260px] mx-auto md:max-w-none overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
            <img
              src={profileImg}
              alt="Eliyas Siyum Biratu"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </ScrollAnimation>

        <ScrollAnimation>
          <ExpandableSection
            preview="Software Engineer based in Addis Ababa, specializing in backend architecture, REST APIs, Linux systems, and network security."
          >
            <div className="space-y-4 theme-text-muted leading-relaxed text-[15px]">
              <p>
                A 2026 BSc Software Engineering graduate with Distinction from Adama
                Science and Technology University (CGPA 3.33, major GPA 3.47, National
                Exit Exam 71.25%), I architect microservices-ready backends and RESTful
                APIs with Java Spring Boot, Django, FastAPI, and Laravel, paired with
                React and Next.js interfaces.
              </p>
              <p>
                As Software and IT Professional (Super Administrator) at Ola Trading PLC,
                I oversee production deployments, enterprise IT operations, and two live
                E-school platforms—Addis Ethio-Harvard and School of Success. Earlier, I
                completed full-stack ERP and network security internships at Oromia Seed
                Enterprise and INSA Ethiopia.
              </p>
              <p>
                My engineering practice centers on clean architecture, Agile and Scrum
                delivery, Linux server administration, and Wireshark traffic analysis,
                supported by over 500 solved algorithmic problems on LeetCode and
                Codeforces and production hosting across AWS, Yegara.com, Vercel, Render,
                and Netlify.
              </p>
            </div>
          </ExpandableSection>

          <p className="font-mono-meta text-xs theme-text-subtle mt-5">
            Addis Ababa, Ethiopia · BSc Distinction (2026) · 500+ LeetCode &amp; Codeforces
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
            >
              Download CV
            </a>
            <Link to="/skills" className="btn-secondary text-sm">
              My Skills
            </Link>
          </div>
        </ScrollAnimation>
      </div>

      {/* Hairline-divided highlights strip (no floating boxes) */}
      <ScrollAnimation>
        <div className="mt-14 border-y border-[var(--color-border)] grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[var(--color-border)]">
          {achievements.map((a, idx) => (
            <div
              key={a.title}
              className={`py-4 sm:py-5 sm:px-5 lg:first:pl-0 lg:last:pr-0 ${
                idx < achievements.length - 1 ? "border-b sm:border-b-0 border-[var(--color-border)]" : ""
              } ${idx < 2 ? "sm:border-b lg:border-b-0 border-[var(--color-border)]" : ""} ${
                idx % 2 === 0 ? "sm:border-r lg:border-r-0 border-[var(--color-border)]" : ""
              }`}
            >
              <span className="font-mono-meta text-[11px] uppercase tracking-wider theme-accent block mb-1">
                {a.label}
              </span>
              <h2 className="font-semibold theme-text text-base">{a.title}</h2>
              <p className="theme-text-muted text-xs mt-1 leading-relaxed">
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollAnimation>

      <ScrollAnimation>
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          <div>
            <h2 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-3">
              Focus Areas
            </h2>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span key={interest} className="skill-tag">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-3">
              Spoken Languages
            </h2>
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="py-2.5 flex items-center justify-between text-sm"
                >
                  <span className="theme-text font-medium">{lang.name}</span>
                  <span className="font-mono-meta text-xs theme-text-subtle">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default About;
