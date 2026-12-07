import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'SOW CARE', href: '#sow-care' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="font-serif text-2xl font-medium tracking-tight text-[#141413] transition-colors hover:text-[#6D2832] sm:text-[26px]"
        >
          {PROFILE.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#5C5A55] transition-colors hover:text-[#141413]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            download="Arvind_SK_Resume.pdf"
            className="border-b border-[#6D2832] pb-0.5 text-[13px] font-medium text-[#6D2832] transition-opacity hover:opacity-75"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-1.5 text-[#141413] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E2DFD7] bg-[#FAF8F5] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-[#3B3935] hover:text-[#6D2832]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              download="Arvind_SK_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block w-fit border-b border-[#6D2832] pb-0.5 text-sm font-medium text-[#6D2832]"
            >
              Download Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
