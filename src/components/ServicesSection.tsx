import { ArrowUpRight, Camera, Code2, Cpu, Play, Presentation, Radio, Tv, Video } from 'lucide-react';
import { SERVICE_PILLARS, type ScopeCategory, type ServicePillar } from '../data/site';

interface ServicesSectionProps {
  onSelectService: (category: ScopeCategory) => void;
}

function ServiceIcon({ icon }: { icon: ServicePillar['icon'] }) {
  const iconClass = 'h-5 w-5 text-amber-400';
  switch (icon) {
    case 'radio':
      return <Radio className={iconClass} aria-hidden="true" />;
    case 'video':
      return <Video className={iconClass} aria-hidden="true" />;
    case 'camera':
      return <Camera className={iconClass} aria-hidden="true" />;
    case 'tv':
      return <Tv className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'presentation':
      return <Presentation className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-slate-800/80 py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-amber-400 uppercase">
              Core Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Seven disciplines, one straight-shooting engineer.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            From ranch-wide wireless links to multi-camera live broadcasts and custom local
            software—every job is architected to work cleanly when it counts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PILLARS.map((service) => {
            if (service.fullWidth) {
              return (
                <article
                  key={service.code}
                  className="gunmetal-card gunmetal-card-interactive relative overflow-hidden rounded-xl p-6 sm:p-7 md:col-span-2 lg:col-span-3"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-500/75 via-sky-400/40 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                    <div className="max-w-3xl flex-1">
                      <div className="flex items-center justify-between gap-4 lg:justify-start">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0b0f17]">
                          <ServiceIcon icon={service.icon} />
                        </div>
                        <span className="font-mono text-xs tracking-[0.14em] text-slate-500">
                          /{service.code}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {service.summary}
                      </p>

                      <ul
                        className="mt-4 flex flex-wrap gap-1.5"
                        aria-label={`${service.title} highlights`}
                      >
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="rounded border border-slate-800 bg-[#0b0f17]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.scopeCategory)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-amber-600 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-950 transition-colors hover:bg-amber-500"
                      >
                        <span>Scope this service</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {service.secondaryLinkLabel && service.secondaryLinkUrl ? (
                        <a
                          href={service.secondaryLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-700/80 bg-[#0b0f17]/80 px-4 py-2.5 text-xs font-semibold text-sky-300 transition-colors hover:border-amber-500/60 hover:text-amber-300"
                        >
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>{service.secondaryLinkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={service.code}
                className="gunmetal-card gunmetal-card-interactive flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0b0f17]">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="font-mono text-xs tracking-[0.14em] text-slate-500">
                      /{service.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-100">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{service.summary}</p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${service.title} highlights`}>
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-slate-800 bg-[#0b0f17]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.scopeCategory)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-sky-400 transition-colors hover:text-amber-400"
                  >
                    <span>Scope this service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
