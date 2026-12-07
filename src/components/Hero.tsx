import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import portraitFormal from '../assets/portraits/pic2.png';

export function Hero() {
  return (
    <section id="top" className="overflow-x-clip border-b border-[#E2DFD7] pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              {PROFILE.role} · {PROFILE.location}
            </p>

            <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-normal tracking-tight text-[#141413] sm:text-6xl lg:text-[4rem]">
              Building meaningful software with code, intelligence, and{' '}
              <span className="italic text-[#6D2832]">creativity.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#5C5A55] sm:text-lg">
              I&apos;m <span className="font-medium text-[#141413]">{PROFILE.name}</span>, an
              Information Technology undergraduate and full-stack developer at{' '}
              <span className="text-[#141413]">{PROFILE.affiliation}</span>. I design and build
              AI-powered, database-driven, and interactive web systems.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#E2DFD7] pt-7 text-sm">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 font-medium text-[#141413] underline decoration-[#6D2832] decoration-1 underline-offset-4 transition-colors hover:text-[#6D2832]"
              >
                Selected projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Arvind_SK_Resume.pdf"
                className="font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                Download resume (PDF)
              </a>

              <a
                href="#contact"
                className="font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                Contact
              </a>

              <span className="hidden text-[#D6D2C9] sm:inline">|</span>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:-mt-36 xl:-mt-40 lg:justify-end">
            <img
              src={portraitFormal}
              alt="Monochrome formal portrait of Arvind S.K."
              className="portrait-bottom-fade h-auto w-full max-w-[460px] object-contain sm:max-w-[540px] lg:w-[125%] lg:max-w-[640px] lg:translate-x-36 xl:translate-x-44"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
