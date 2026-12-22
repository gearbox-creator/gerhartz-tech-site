import { BrandMark } from './BrandMark';
import { CONTACT_EMAIL } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#080b11] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMark className="h-8 w-8 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-slate-200">Gerhartz Technologies</p>
            <p className="font-mono text-[11px] text-slate-400">
              Southwest Nebraska · Zero trackers · Built to own
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
          <a
            href="https://lan-scoreboard.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-amber-400"
          >
            Scoreboard LAN
          </a>
          <a
            href="https://hopewellcreations.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-400"
          >
            Hopewell Creations
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono transition-colors hover:text-slate-200"
          >
            {CONTACT_EMAIL}
          </a>
          <span className="text-slate-500">&copy; {year} Gerhartz Technologies</span>
        </div>
      </div>
    </footer>
  );
}
