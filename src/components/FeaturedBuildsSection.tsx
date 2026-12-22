import { ArrowUpRight, BookOpen, Cpu, Layers } from 'lucide-react';
import { FEATURED_BUILDS, type FeaturedBuild, type ScopeCategory } from '../data/site';

interface FeaturedBuildsSectionProps {
  onSelectService: (category: ScopeCategory) => void;
}

function BuildIcon({ icon }: { icon: FeaturedBuild['icon'] }) {
  switch (icon) {
    case 'cpu':
      return <Cpu className="h-5 w-5 text-amber-400" aria-hidden="true" />;
    case 'layers':
      return <Layers className="h-5 w-5 text-sky-400" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="h-5 w-5 text-sky-400" aria-hidden="true" />;
  }
}

export function FeaturedBuildsSection({ onSelectService }: FeaturedBuildsSectionProps) {
  return (
    <section
      id="builds"
      className="border-b border-slate-800/80 bg-[#0e131e]/70 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-sky-400 uppercase">
            Live Products &amp; Systems
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Built by Gerhartz Technologies
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Real shipping hardware appliances and offline-first software running in the wild—proof
            of the same zero-bloat engineering applied to every local client build.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FEATURED_BUILDS.map((build) => {
            const isAmber = build.badgeTone === 'amber';
            return (
              <article
                key={build.name}
                className="gunmetal-card gunmetal-card-interactive relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-6"
              >
                {/* Top hairline accent */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] ${
                    isAmber
                      ? 'bg-gradient-to-r from-amber-500/80 via-amber-400/40 to-transparent'
                      : 'bg-gradient-to-r from-sky-400/80 via-sky-400/35 to-transparent'
                  }`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0b0f17]">
                      <BuildIcon icon={build.icon} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold tracking-tight text-slate-50">
                        {build.name}
                      </h3>
                      <span className="block truncate font-mono text-xs text-slate-400">
                        {build.domainLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                        isAmber
                          ? 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                          : 'border-sky-400/30 bg-sky-400/10 text-sky-300'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isAmber ? 'bg-amber-400' : 'bg-sky-400'
                        }`}
                      />
                      <span>{build.badge}</span>
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {build.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${build.name} architecture`}>
                    {build.specs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded border border-slate-800 bg-[#0b0f17]/85 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-5">
                  <a
                    href={build.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                      isAmber
                        ? 'bg-amber-600 text-slate-950 hover:bg-amber-500'
                        : 'border border-sky-400/40 bg-sky-400/10 text-sky-200 hover:border-sky-400 hover:bg-sky-400/20'
                    }`}
                  >
                    <span>Visit {build.domainLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {build.secondaryActionLabel && build.secondaryScopeCategory ? (
                    <button
                      type="button"
                      onClick={() => onSelectService(build.secondaryScopeCategory!)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#0b0f17]/70 px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-amber-500/50 hover:text-amber-300"
                    >
                      <span>{build.secondaryActionLabel}</span>
                    </button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
