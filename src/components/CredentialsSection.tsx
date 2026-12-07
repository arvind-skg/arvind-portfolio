import {
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP_AND_ACHIEVEMENTS,
} from '../data/portfolio';

export function CredentialsSection() {
  return (
    <>
      {/* Achievements & Leadership */}
      <section id="achievements" className="border-b border-[#E2DFD7] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
                05 · Recognition
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
                Achievements &amp; Leadership
              </h2>
            </div>

            <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7] lg:col-span-8">
              {LEADERSHIP_AND_ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="font-mono text-xs text-[#78756E] sm:col-span-3">
                    {item.year}
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-medium text-[#141413]">{item.title}</h3>
                    <p className="mt-0.5 text-xs font-medium text-[#6D2832]">{item.context}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5A55]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="border-b border-[#E2DFD7] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
                06 · Education
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413]">
                Academic Background
              </h2>

              <div className="mt-8 divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-[#78756E]">{edu.period}</span>
                      <span className="font-mono text-xs font-medium text-[#6D2832]">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-normal text-[#141413]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#3B3935]">{edu.institution}</p>
                    <p className="mt-0.5 text-xs text-[#78756E]">{edu.location}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="certifications" className="lg:col-span-6">
              <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
                07 · Certifications
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413]">
                Courses &amp; Credentials
              </h2>

              <div className="mt-8 divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={`${cert.title}-${cert.issuer}`}
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <span className="text-sm font-medium text-[#141413]">{cert.title}</span>
                    <span className="shrink-0 font-mono text-xs text-[#78756E]">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
