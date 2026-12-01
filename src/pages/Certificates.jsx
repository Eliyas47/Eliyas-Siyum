import { MapPin, Calendar, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import ExpandableSection from "@/components/ExpandableSection";
import UniversityImage from "@/components/UniversityImage";
import astuImg from "@/assets/education/astu.jpg";
import graduationPortrait from "@/assets/profile/graduation-portrait.jpg";
import resumePdf from "@/assets/files/cv_pdf/Eliyas_Siyum_Resume.pdf";

const certificate = {
  title: "Bachelor of Science in Software Engineering (Distinction)",
  institution: "Adama Science and Technology University (ASTU)",
  location: "Adama, Oromia, Ethiopia",
  period: "Graduated 2026",
  grade: "CGPA: 3.33 / 4.0 · Major GPA: 3.47 · National Exit Exam: 71.25%",
  preview:
    "Graduated with Distinction (2026) in BSc Software Engineering from ASTU, achieving a 3.33 CGPA, 3.47 major GPA, and 71.25% on the National Exit Exam.",
  description:
    "Focus areas include backend systems, databases, networking, and AI/ML — preparing me for enterprise software engineering, microservices architecture, and network security roles.",
  highlights: [
    "Distinction (2026)",
    "CGPA 3.33 · Major GPA 3.47",
    "National Exit Exam: 71.25%",
    "Backend Systems",
    "Databases",
    "Networking & AI/ML",
  ],
};

const Certificates = () => {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pb-24">
      <ScrollAnimation>
        <p className="section-label">Credentials</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-8">
          Academic Certificate
        </h1>
      </ScrollAnimation>

      <ScrollAnimation>
        <article className="border border-[var(--color-border)] rounded-md overflow-hidden bg-[var(--color-surface)]">
          <UniversityImage src={astuImg} alt={certificate.institution} />

          <div className="p-6 sm:p-8 grid md:grid-cols-[200px,1fr] gap-6 sm:gap-8 items-start">
            <div className="w-full max-w-[200px] mx-auto md:mx-0">
              <div className="overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
                <img
                  src={graduationPortrait}
                  alt="Eliyas Siyum Biratu — ASTU Graduation"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
              <p className="mt-2 font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle">
                Class of 2026 · ASTU
              </p>
            </div>

            <div>
              <p className="font-mono-meta text-xs uppercase tracking-wider theme-accent mb-2">
                {certificate.period}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold theme-text mb-1">
                {certificate.title}
              </h2>
              <p className="theme-text-muted font-medium mb-5">
                {certificate.institution}
              </p>

              <ExpandableSection preview={certificate.preview}>
                <div className="flex flex-wrap gap-4 text-xs font-mono-meta theme-text-subtle mb-4 pt-3 border-t border-[var(--color-border)]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {certificate.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    {certificate.period}
                  </span>
                  <span className="flex items-center gap-1.5 theme-text">
                    <BookOpen className="w-3.5 h-3.5 shrink-0 theme-accent" />
                    {certificate.grade}
                  </span>
                </div>

                <p className="theme-text-muted text-sm sm:text-[15px] leading-relaxed mb-5">
                  {certificate.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {certificate.highlights.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--color-border)]">
                  <a
                    href={resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-sm"
                  >
                    View Academic Record (CV)
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <Link to="/education" className="btn-secondary text-sm">
                    Full Education Details
                  </Link>
                </div>
              </ExpandableSection>
            </div>
          </div>
        </article>
      </ScrollAnimation>
    </div>
  );
};

export default Certificates;
