import { PROFILE } from '../data/portfolio';
import portraitSpeaking from '../assets/portraits/pic1.png';

const DISCIPLINES = [
  {
    title: 'Full-Stack Architecture',
    detail:
      'End-to-end applications built with React, TypeScript, Django, Flask, Node.js, and PostgreSQL with clear data models and REST APIs.',
  },
  {
    title: 'Applied AI & Verification',
    detail:
      'Integrating scikit-learn models (Random Forest, TF-IDF), geospatial intelligence, and cryptographic audit trails into practical workflows.',
  },
  {
    title: 'Interface & Visual Craft',
    detail:
      'Translating Figma layouts into responsive, accessible interfaces and interactive 2D/3D visualizations using Leaflet and Three.js.',
  },
];

export function About() {
  return (
    <section id="about" className="border-b border-[#E2DFD7] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              01 · About
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
              Engineering with clarity and restraint.
            </h2>

            <div className="mt-4 flex justify-center lg:-mt-2 lg:-ml-4 lg:justify-start">
              <img
                src={portraitSpeaking}
                alt="Arvind S.K. speaking at a technical event podium"
                className="portrait-bottom-fade h-auto w-full max-w-[360px] object-contain sm:max-w-[420px] lg:max-w-[460px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-2xl text-base leading-relaxed text-[#3B3935] sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-10 divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
              {DISCIPLINES.map((item, idx) => (
                <div
                  key={item.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="font-mono text-xs text-[#78756E] sm:col-span-1">
                    0{idx + 1}
                  </div>
                  <h3 className="font-medium text-[#141413] sm:col-span-4">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5C5A55] sm:col-span-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
