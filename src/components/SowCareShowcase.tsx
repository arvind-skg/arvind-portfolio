import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SOW_CARE_CASE_STUDY } from '../data/portfolio';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export function SowCareShowcase() {
  const [activePairIdx, setActivePairIdx] = useState(0);
  const currentPair = SOW_CARE_CASE_STUDY.comparisons[activePairIdx];

  return (
    <section id="sow-care" className="border-b border-[#E2DFD7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DFD7] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              Featured Case Study · {SOW_CARE_CASE_STUDY.role} · {SOW_CARE_CASE_STUDY.period}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
              {SOW_CARE_CASE_STUDY.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C5A55]">
              {SOW_CARE_CASE_STUDY.summary}
            </p>
          </div>

          <a
            href={SOW_CARE_CASE_STUDY.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 transition-colors hover:text-[#6D2832]"
          >
            Visit sowcare.in
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Comparison Controls + Slider */}
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-6">
              {SOW_CARE_CASE_STUDY.comparisons.map((pair, idx) => (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => setActivePairIdx(idx)}
                  className={`pb-1 text-xs font-medium transition-colors ${
                    idx === activePairIdx
                      ? 'border-b border-[#6D2832] text-[#141413]'
                      : 'text-[#78756E] hover:text-[#141413]'
                  }`}
                >
                  {pair.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[#78756E]">
              Drag divider or use arrow keys
            </span>
          </div>

          <BeforeAfterSlider
            beforeSrc={currentPair.before}
            afterSrc={currentPair.after}
            beforeAlt={`SOW CARE Charitable Trust original website — ${currentPair.label}`}
            afterAlt={`SOW CARE Charitable Trust redesigned website — ${currentPair.label}`}
          />
        </div>

        {/* Browser Frame + Contribution Breakdown */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-3 font-mono text-[11px] tracking-wider text-[#78756E] uppercase">
              Redesigned Browser View
            </p>
            <div className="border border-[#D6D2C9] bg-[#F1EFEA]">
              <div className="flex items-center justify-between border-b border-[#D6D2C9] bg-[#FAF8F5] px-3.5 py-2">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full border border-[#B8B3A8]" />
                  <span className="h-2 w-2 rounded-full border border-[#B8B3A8]" />
                  <span className="h-2 w-2 rounded-full border border-[#B8B3A8]" />
                </div>
                <span className="font-mono text-[11px] text-[#5C5A55]">https://sowcare.in/</span>
                <span className="w-6" />
              </div>
              <img
                src={currentPair.after}
                alt={`Redesigned SOW CARE browser view — ${currentPair.label}`}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6 lg:pl-4">
            <div>
              <p className="font-mono text-[11px] tracking-wider text-[#78756E] uppercase">
                Contribution Breakdown
              </p>
              <ul className="mt-4 divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
                {SOW_CARE_CASE_STUDY.contributions.map((item) => (
                  <li key={item} className="py-3 text-sm leading-relaxed text-[#3B3935]">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="font-mono text-[11px] tracking-wider text-[#78756E] uppercase">
                  Pages Delivered
                </p>
                <p className="mt-2 text-sm text-[#141413]">
                  {SOW_CARE_CASE_STUDY.pages.join(' · ')}
                </p>
              </div>
            </div>

            <p className="mt-6 border-t border-[#E2DFD7] pt-4 font-mono text-xs text-[#78756E]">
              {SOW_CARE_CASE_STUDY.tech.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
