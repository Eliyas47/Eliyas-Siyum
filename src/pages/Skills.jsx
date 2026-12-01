import { ScrollAnimation } from "@/components/ScrollAnimation";
import { SKILL_CATEGORIES } from "@/data/skills";

const Skills = () => {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-24">
      <ScrollAnimation>
        <p className="section-label">Technical Stack</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-4">
          Technical Skills
        </h1>
      </ScrollAnimation>

      <ScrollAnimation>
        <p className="theme-text-muted mb-12 max-w-2xl leading-relaxed">
          A complete index of my engineering stack — spanning backend frameworks
          (Spring Boot, Django, FastAPI, Laravel), frontend UIs, Linux &amp; network
          security, cloud deployment, ERP/school administration, and AI integration.
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
        {SKILL_CATEGORIES.map((group, index) => {
          const Icon = group.icon;
          const num = String(index + 1).padStart(2, "0");
          return (
            <ScrollAnimation key={group.category}>
              <article className="border-t border-[var(--color-border)] pt-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 theme-accent shrink-0" />
                    <h2 className="text-base font-semibold theme-text">
                      {group.category}
                    </h2>
                  </div>
                  <span className="font-mono-meta text-xs theme-text-subtle">
                    {num}
                  </span>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <span className="skill-tag inline-block">{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollAnimation>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
