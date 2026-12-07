import { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const featured = filtered.filter((p) => p.tier === 'featured');
  const secondary = filtered.filter((p) => p.tier === 'secondary');

  const handleSelectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setActiveProject(found);
  };

  return (
    <section id="projects" className="border-b border-[#E2DFD7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DFD7] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              02 · Selected Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-x-6 gap-y-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-b border-[#6D2832] text-[#141413]'
                      : 'text-[#78756E] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Editorial Grid */}
        {featured.length > 0 && (
          <div className="mt-12 space-y-16">
            {/* Lead Featured Project — Wide Editorial Split */}
            {featured[0] && (
              <article
                onClick={() => setActiveProject(featured[0])}
                className="group grid cursor-pointer gap-8 border-b border-[#E2DFD7] pb-14 lg:grid-cols-12 lg:items-center"
              >
                <div className="overflow-hidden border border-[#E2DFD7] bg-[#F1EFEA] lg:col-span-7">
                  <img
                    src={featured[0].images[0]}
                    alt={`${featured[0].title} screenshot`}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-5 lg:pl-4">
                  <div className="font-mono text-[11px] tracking-wider text-[#78756E] uppercase">
                    {featured[0].role}
                  </div>
                  <h3 className="mt-2 flex items-baseline justify-between gap-3 font-serif text-3xl font-normal text-[#141413] transition-colors group-hover:text-[#6D2832]">
                    <span>{featured[0].title}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#78756E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6D2832]" />
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6D2832]">
                    {featured[0].subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C5A55]">
                    {featured[0].summary}
                  </p>

                  {featured[0].award && (
                    <p className="mt-4 border-l-2 border-[#6D2832] pl-3 text-xs leading-relaxed text-[#3B3935]">
                      {featured[0].award}
                    </p>
                  )}

                  {featured[0].integrityNote && (
                    <p className="mt-4 border-l-2 border-[#D6D2C9] pl-3 text-xs leading-relaxed text-[#5C5A55]">
                      {featured[0].integrityNote}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                    <p className="font-mono text-[11px] text-[#78756E]">
                      {featured[0].tech.join(' · ')}
                    </p>
                    {featured[0].githubUrl && (
                      <a
                        href={featured[0].githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 font-mono text-[11px] font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 hover:text-[#6D2832]"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Featured Projects — Varied Editorial Columns */}
            {featured.length > 1 && (
              <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                {featured.slice(1).map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    className="group flex cursor-pointer flex-col"
                  >
                    <div className="overflow-hidden border border-[#E2DFD7] bg-[#F1EFEA]">
                      <img
                        src={project.images[0]}
                        alt={`${project.title} screenshot`}
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-4 flex-1">
                      <div className="font-mono text-[11px] tracking-wider text-[#78756E] uppercase">
                        {project.role}
                      </div>
                      <h3 className="mt-1.5 flex items-baseline justify-between gap-2 font-serif text-2xl font-normal text-[#141413] transition-colors group-hover:text-[#6D2832]">
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78756E] group-hover:text-[#6D2832]" />
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#6D2832]">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
                        {project.summary}
                      </p>

                      {project.integrityNote && (
                        <p className="mt-3 border-l border-[#D6D2C9] pl-2.5 text-[11px] leading-relaxed text-[#78756E]">
                          {project.integrityNote}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#E2DFD7] pt-3">
                      <p className="font-mono text-[11px] text-[#78756E]">
                        {project.tech.slice(0, 5).join(' · ')}
                        {project.tech.length > 5 ? ` · +${project.tech.length - 5}` : ''}
                      </p>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="shrink-0 font-mono text-[11px] font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 hover:text-[#6D2832]"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Secondary Applications */}
        {secondary.length > 0 && (
          <div className="mt-16 border-t border-[#E2DFD7] pt-12">
            <p className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
              Additional Applications
            </p>
            <div className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2">
              {secondary.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group flex cursor-pointer flex-col"
                >
                  <div className="overflow-hidden border border-[#E2DFD7] bg-[#F1EFEA]">
                    <img
                      src={project.images[0]}
                      alt={`${project.title} screenshot`}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4">
                    <div className="font-mono text-[11px] tracking-wider text-[#78756E] uppercase">
                      {project.role}
                    </div>
                    <h3 className="mt-1 flex items-baseline justify-between gap-2 font-serif text-2xl font-normal text-[#141413] transition-colors group-hover:text-[#6D2832]">
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78756E] group-hover:text-[#6D2832]" />
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#6D2832]">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">
                      {project.summary}
                    </p>
                    <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#E2DFD7] pt-3">
                      <p className="font-mono text-[11px] text-[#78756E]">
                        {project.tech.join(' · ')}
                      </p>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="shrink-0 font-mono text-[11px] font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 hover:text-[#6D2832]"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-sm text-[#5C5A55]">
            No projects match the selected category.
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        allProjects={PROJECTS}
        onSelectProject={handleSelectById}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
