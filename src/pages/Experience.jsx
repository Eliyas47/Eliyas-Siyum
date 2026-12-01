import { ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { EXPERIENCES } from "@/data/experience";

const Experience = () => {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-24">
      <ScrollAnimation>
        <p className="section-label">Experience</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-3">
          Professional Experience
        </h1>
        <p className="theme-text-muted max-w-2xl leading-relaxed mb-10">
          Production systems administration, full-stack ERP development, and
          enterprise network security across commercial and national institutions.
        </p>
      </ScrollAnimation>

      <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {EXPERIENCES.map((exp) => (
          <ScrollAnimation key={`${exp.title}-${exp.company}`}>
            <article className="py-8 sm:py-10 grid md:grid-cols-[270px,1fr] gap-6 md:gap-10 items-start">
              <div>
                <div className="flex items-start gap-3 mb-2">
                  {exp.logo && (
                    <div className="w-11 h-11 rounded bg-white border border-[var(--color-border)] p-1.5 flex-shrink-0 flex items-center justify-center">
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h2 className="font-semibold text-base theme-text">
                      {exp.company}
                    </h2>
                    <p className="font-mono-meta text-xs theme-text-subtle mt-1">
                      {exp.period && exp.period !== exp.type
                        ? `${exp.period} · ${exp.type}`
                        : exp.period || exp.type}
                    </p>
                  </div>
                </div>
                <p className="font-mono-meta text-xs theme-text-muted mt-2">
                  {exp.location}
                </p>
              </div>

              <div>
                <h3 className="font-editorial text-2xl font-semibold theme-text mb-4">
                  {exp.title}
                </h3>

                <ul className="space-y-2.5">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 theme-text-muted text-sm sm:text-[15px]"
                    >
                      <span className="theme-accent mt-1.5 text-[10px] shrink-0">
                        ■
                      </span>
                      <span className="leading-relaxed">{item}</span>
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
            </article>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Experience;
