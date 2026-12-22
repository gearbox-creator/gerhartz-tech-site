import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { HeroBackdrop } from './HeroBackdrop';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/80 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <HeroBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Location & Technical Eyebrow */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-800 bg-[#121826]/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.07em] text-slate-300 uppercase sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
            <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            <span className="truncate">Palisade · McCook · Imperial · Trenton</span>
          </div>

          {/* Monogram + Brand Headline */}
          <div className="flex items-start gap-4 sm:items-center sm:gap-5">
            <BrandMark
              className="mt-1 h-14 w-14 shrink-0 sm:mt-0 sm:h-16 sm:w-16"
              title="Gerhartz Technologies GT Monogram"
            />
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
                Gerhartz Technologies
              </h1>
            </div>
          </div>

          <p className="mt-5 text-lg font-medium tracking-tight text-amber-400/95 sm:text-2xl sm:leading-snug">
            Network Engineering, Live Broadcast, Media &amp; Custom Systems for Southwest Nebraska
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
            Grounded in 15+ years of network engineering and hands-on technical craft—delivering
            dependable rural wireless, multi-camera live broadcast, photography, venue AV, custom
            systems, and local-first software across Palisade, McCook, Imperial, Trenton, and
            surrounding communities.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-amber-500"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700/90 bg-[#121826]/90 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-500/60 hover:text-amber-300"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4 text-sky-400" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clean Architectural Spec Strip — strictly factual craft pillars */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-800/90 pt-8 sm:grid-cols-3 sm:gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-[0.14em] text-amber-400 uppercase">
              15+ Years Field Experience
            </span>
            <p className="text-sm text-slate-300">
              Practical network architecture, broadcast reliability, and clean hardware installs.
            </p>
          </div>
          <div className="flex flex-col gap-1 border-t border-slate-800/70 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <span className="font-mono text-xs tracking-[0.14em] text-sky-400 uppercase">
              Zero Monthly Lock-In
            </span>
            <p className="text-sm text-slate-300">
              Systems, static sites, and local-first tools built to own outright without bloat.
            </p>
          </div>
          <div className="flex flex-col gap-1 border-t border-slate-800/70 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <span className="font-mono text-xs tracking-[0.14em] text-slate-300 uppercase">
              Direct Local Craft
            </span>
            <p className="text-sm text-slate-300">
              Hands-on service directly with Shane across Southwest Nebraska.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
