import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#E2DFD7] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              03 · Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
              Internships &amp; Lead Roles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
              Hands-on roles across DevOps, full-stack web delivery, front-end engineering, and
              visual design.
            </p>
          </div>

          <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7] lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.organization}-${exp.role}`} className="py-7 first:pt-0 lg:first:pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#141413]">{exp.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-[#6D2832]">
                      {exp.organization} · <span className="font-normal text-[#78756E]">{exp.type}</span>
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#78756E]">{exp.period}</span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3B3935]">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#6D2832]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-[11px] text-[#78756E]">
                  {exp.tags.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
