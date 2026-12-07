import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be restricted in some contexts
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-widest text-[#6D2832] uppercase">
              08 · Contact
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-normal tracking-tight text-[#141413] sm:text-5xl">
              Let&apos;s build something thoughtful together.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C5A55]">
              Open to full-stack engineering internships, applied AI/ML collaborations, and
              software development opportunities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 hover:text-[#6D2832]"
              >
                Send an email
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#6D2832]" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy email
                  </>
                )}
              </button>

              <a
                href={PROFILE.resumePath}
                download="Arvind_SK_Resume.pdf"
                className="font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                Resume (PDF)
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7] lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-mono text-xs text-[#78756E] uppercase">Email</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm font-medium text-[#141413] hover:text-[#6D2832]"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-mono text-xs text-[#78756E] uppercase">Phone</span>
              <span className="font-mono text-sm text-[#141413]">+91 {PROFILE.phone}</span>
            </div>

            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-mono text-xs text-[#78756E] uppercase">GitHub</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#141413] hover:text-[#6D2832]"
              >
                github.com/arvind-skg
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-mono text-xs text-[#78756E] uppercase">LinkedIn</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#141413] hover:text-[#6D2832]"
              >
                arvind-sk-b4688a292
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-mono text-xs text-[#78756E] uppercase">Location</span>
              <span className="text-sm text-[#5C5A55]">{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
