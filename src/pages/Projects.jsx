import { Github, ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { PROJECTS } from "@/data/projects";

function ProjectCover({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-52 object-cover group-hover:scale-[1.02] transition-transform duration-300"
        loading="lazy"
      />
    );
  }

  if (project.placeholder?.logo) {
    return (
      <div className="w-full h-52 bg-[var(--color-bg-elevated)] flex flex-col items-center justify-center gap-3">
        <div className="w-20 h-20 rounded-md bg-white border border-[var(--color-border)] p-2.5 flex items-center justify-center">
          <img
            src={project.placeholder.logo}
            alt={project.title}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>
        <span className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle">
          {project.placeholder.label}
        </span>
      </div>
    );
  }

  const Icon = project.placeholder.icon;

  return (
    <div className="w-full h-52 bg-[var(--color-bg-elevated)] flex flex-col items-center justify-center gap-3">
      <div className="w-12 h-12 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] flex items-center justify-center">
        <Icon className="w-6 h-6 theme-primary" aria-hidden="true" />
      </div>
      <span className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle">
        {project.placeholder.label}
      </span>
    </div>
  );
}

const Projects = () => {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-24">
      <ScrollAnimation>
        <p className="section-label">Portfolio</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-4">
          Featured Projects
        </h1>
      </ScrollAnimation>
      <ScrollAnimation>
        <p className="theme-text-muted mb-12 max-w-2xl leading-relaxed">
          Production platforms, enterprise ERP and school systems, RAG AI assistants,
          Linux &amp; Wireshark security labs, and deep learning work.
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-x-10 gap-y-12 pt-8 border-t border-[var(--color-border)]">
        {PROJECTS.map((project, index) => (
          <ScrollAnimation key={project.title}>
            <article className="group h-full flex flex-col">
              <div className="overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)] mb-4">
                <ProjectCover project={project} />
              </div>

              <div className="flex items-baseline gap-2.5 mb-1.5">
                <span className="font-mono-meta text-xs theme-accent shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-semibold theme-text">
                  {project.title}
                </h2>
              </div>

              <p className="theme-text-muted mb-3 flex-grow leading-relaxed text-sm">
                {project.description}
              </p>

              <p className="font-mono-meta text-xs theme-text-subtle mb-3">
                {project.tags.join(" · ")}
              </p>

              <div className="flex flex-wrap gap-5 pt-2.5 border-t border-[var(--color-border)]">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 theme-text-muted hover:theme-accent transition-colors text-sm font-medium"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
                {project.liveLinks?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 editorial-link text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </article>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Projects;
