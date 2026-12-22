import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#builds', label: 'Built Here' },
  { href: '#field-work', label: 'Field Work' },
  { href: '#how-i-work', label: 'How I Work' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0f17]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-slate-100 focus-visible:rounded"
          aria-label="Gerhartz Technologies Home"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-slate-100 sm:text-[15px]">
              Gerhartz Technologies
            </span>
            <span className="block font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
              Southwest Nebraska
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-amber-500"
          >
            Start a Project
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 bg-[#121826] text-slate-200 transition-colors hover:border-slate-700 hover:text-amber-400 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-slate-800/80 bg-[#0d121d] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/70 hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-amber-600 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-500"
            >
              Start a Project
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
