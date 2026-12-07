import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="border-b border-[#E2DFD7] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              04 · Capabilities
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
              Technical Stack
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
              Languages, frameworks, machine learning tools, and design software used across my
              projects.
            </p>
          </div>

          <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7] lg:col-span-8">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <h3 className="font-mono text-xs tracking-wider text-[#78756E] uppercase sm:col-span-4">
                  {group.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#141413] sm:col-span-8">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
