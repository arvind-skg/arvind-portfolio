import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#E2DFD7] bg-[#FAF8F5] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-[#78756E] sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.location}
        </p>
        <a href="#top" className="font-medium text-[#5C5A55] transition-colors hover:text-[#141413]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
