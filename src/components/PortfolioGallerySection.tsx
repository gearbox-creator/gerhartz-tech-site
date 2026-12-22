import { useState } from 'react';
import { ArrowUpRight, Expand, Film, Play, X } from 'lucide-react';
import {
  FEATURED_VIDEO_SHOWCASE,
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  SHOWCASE_PLATES,
  type PortfolioCategory,
  type PortfolioItem,
  type ShowcasePlate,
} from '../data/portfolio';

function DisciplineSchematic({ type }: { type: ShowcasePlate['schematic'] }) {
  if (type === 'photography') {
    return (
      <svg viewBox="0 0 360 190" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="360" height="190" fill="#0b0f17" />
        {/* Rule-of-thirds viewfinder grid */}
        <line x1="120" y1="24" x2="120" y2="166" stroke="#334155" strokeDasharray="3 4" />
        <line x1="240" y1="24" x2="240" y2="166" stroke="#334155" strokeDasharray="3 4" />
        <line x1="36" y1="72" x2="324" y2="72" stroke="#334155" strokeDasharray="3 4" />
        <line x1="36" y1="118" x2="324" y2="118" stroke="#334155" strokeDasharray="3 4" />
        {/* Corner crop marks */}
        <path d="M36 42 V24 H54 M306 24 H324 V42 M36 148 V166 H54 M306 166 H324 V148" stroke="#f59e0b" strokeWidth="1.75" />
        {/* Optical reticle */}
        <circle cx="180" cy="95" r="28" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.25" />
        <circle cx="180" cy="95" r="3" fill="#f59e0b" />
        <path d="M180 57 V69 M180 121 V133 M142 95 H154 M206 95 H218" stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1.2" />
        <text x="46" y="42" fill="#94a3b8" fontFamily="monospace" fontSize="9.5" letterSpacing="1.4">
          RAW · 35MM / 85MM · CALIBRATED
        </text>
        <text x="242" y="156" fill="#38bdf8" fontFamily="monospace" fontSize="9.5" letterSpacing="1.2">
          ISO 200 · 1/500
        </text>
      </svg>
    );
  }

  if (type === 'broadcast') {
    return (
      <svg viewBox="0 0 360 190" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="360" height="190" fill="#0b0f17" />
        {/* Multi-cam input nodes */}
        <rect x="26" y="34" width="68" height="28" rx="4" stroke="#475569" fill="#121826" />
        <text x="38" y="51" fill="#e2e8f0" fontFamily="monospace" fontSize="9.5">CAM 01</text>
        <rect x="26" y="81" width="68" height="28" rx="4" stroke="#475569" fill="#121826" />
        <text x="38" y="98" fill="#e2e8f0" fontFamily="monospace" fontSize="9.5">CAM 02</text>
        <rect x="26" y="128" width="68" height="28" rx="4" stroke="#475569" fill="#121826" />
        <text x="38" y="145" fill="#94a3b8" fontFamily="monospace" fontSize="9.5">AUDIO</text>

        {/* Routing lines */}
        <path d="M94 48 H128 V95 H146" stroke="#f59e0b" strokeWidth="1.5" />
        <path d="M94 95 H146" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M94 142 H128 V95" stroke="#64748b" strokeWidth="1.25" strokeDasharray="3 3" />

        {/* Switcher / Encoder core */}
        <rect x="146" y="64" width="84" height="62" rx="6" stroke="#f59e0b" fill="#121826" strokeWidth="1.5" />
        <text x="158" y="91" fill="#f8fafc" fontFamily="monospace" fontSize="9.5" fontWeight="bold">SWITCHER</text>
        <text x="160" y="107" fill="#f59e0b" fontFamily="monospace" fontSize="8.5">1080p60 PGM</text>

        {/* Uplink output */}
        <path d="M230 95 H264" stroke="#38bdf8" strokeWidth="1.75" />
        <rect x="264" y="72" width="70" height="46" rx="5" stroke="#38bdf8" fill="#121826" strokeWidth="1.25" />
        <circle cx="277" cy="90" r="3" fill="#38bdf8" />
        <text x="285" y="93" fill="#e2e8f0" fontFamily="monospace" fontSize="9">LIVE</text>
        <text x="274" y="108" fill="#94a3b8" fontFamily="monospace" fontSize="8">UPLINK OK</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="360" height="190" fill="#0b0f17" />
      {/* Ground horizon */}
      <line x1="24" y1="150" x2="336" y2="150" stroke="#334155" strokeWidth="1.2" />
      {/* House / Main node */}
      <path d="M44 150 V112 L74 96 L104 112 V150" stroke="#94a3b8" strokeWidth="1.5" fill="#121826" />
      <line x1="74" y1="96" x2="74" y2="72" stroke="#f59e0b" strokeWidth="2" />
      <circle cx="74" cy="70" r="4" fill="#f59e0b" />
      <text x="48" y="168" fill="#94a3b8" fontFamily="monospace" fontSize="9">CORE LAN</text>

      {/* Shop / Outbuilding node */}
      <path d="M244 150 V106 H316 V150" stroke="#94a3b8" strokeWidth="1.5" fill="#121826" />
      <line x1="280" y1="106" x2="280" y2="78" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="280" cy="76" r="4" fill="#38bdf8" />
      <text x="249" y="168" fill="#94a3b8" fontFamily="monospace" fontSize="9">SHOP / VENUE</text>

      {/* Fresnel / P2P RF link beam */}
      <line x1="78" y1="70" x2="276" y2="76" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse
        cx="177"
        cy="73"
        rx="94"
        ry="18"
        stroke="#38bdf8"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <text x="132" y="45" fill="#38bdf8" fontFamily="monospace" fontSize="9.5" letterSpacing="1">
        P2P / PtMP LINE-OF-SIGHT
      </text>
    </svg>
  );
}

function RealPortfolioCard({
  item,
  onOpenLightbox,
}: {
  item: PortfolioItem;
  onOpenLightbox: (item: PortfolioItem) => void;
}) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <article className="gunmetal-card gunmetal-card-interactive flex flex-col overflow-hidden rounded-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#0b0f17]">
        {item.videoEmbedUrl ? (
          videoLoaded ? (
            <iframe
              src={item.videoEmbedUrl}
              title={item.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setVideoLoaded(true)}
              className="group relative flex h-full w-full items-center justify-center bg-[#0b0f17] text-left"
              aria-label={`Play video: ${item.title}`}
            >
              {item.imageSrc ? (
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <DisciplineSchematic type="broadcast" />
              )}
              <span className="absolute inline-flex h-13 w-13 items-center justify-center rounded-full border border-amber-400/60 bg-[#0b0f17]/85 text-amber-400 shadow-lg transition-transform duration-200 group-hover:scale-105">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
            </button>
          )
        ) : item.imageSrc ? (
          <button
            type="button"
            onClick={() => onOpenLightbox(item)}
            className="group relative block h-full w-full"
            aria-label={`View full image: ${item.title}`}
          >
            <img
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded bg-[#0b0f17]/85 px-2 py-1 font-mono text-[10px] text-slate-200 opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-3 w-3 text-amber-400" aria-hidden="true" />
              Inspect
            </span>
          </button>
        ) : (
          <DisciplineSchematic
            type={
              item.category === 'Photography'
                ? 'photography'
                : item.category === 'Videography & Live'
                  ? 'broadcast'
                  : 'network'
            }
          />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
            <span className="text-amber-400 uppercase">{item.category}</span>
            {item.location ? <span>{item.location}</span> : null}
          </div>
          <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-100">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
        </div>

        {item.specs && item.specs.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3">
            {item.specs.map((spec) => (
              <li
                key={spec}
                className="rounded border border-slate-800 bg-[#0b0f17]/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
              >
                {spec}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

export function PortfolioGallerySection() {
  const [activeFilter, setActiveFilter] = useState<'All' | PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const hasRealMedia = PORTFOLIO_ITEMS.length > 0;

  const filteredItems =
    activeFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const filteredPlates =
    activeFilter === 'All'
      ? SHOWCASE_PLATES
      : SHOWCASE_PLATES.filter((plate) => plate.category === activeFilter);

  const showFeaturedVideo =
    activeFilter === 'All' || activeFilter === FEATURED_VIDEO_SHOWCASE.category;

  return (
    <section id="field-work" className="border-b border-slate-800/80 py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-amber-400 uppercase">
              Photography, Video &amp; Field Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Field Work &amp; Media Showcase
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {hasRealMedia
                ? 'Selected photography, broadcast reels, and Southwest Nebraska network & AV installations.'
                : 'Selected local stills, broadcast reels, and Southwest Nebraska field installations—private work samples are always available on request.'}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter field work by discipline"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    selected
                      ? 'border-amber-500/70 bg-amber-500/15 text-amber-300'
                      : 'border-slate-800 bg-[#121826] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Video Showcase Card (visible under "All" and "Videography & Live") */}
        {showFeaturedVideo ? (
          <article className="gunmetal-card gunmetal-card-interactive relative mt-10 overflow-hidden rounded-xl">
            <div
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-500/85 via-amber-400/45 to-sky-400/40"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Static stylized cinema reel link panel (zero external scripts or iframes) */}
              <a
                href={FEATURED_VIDEO_SHOWCASE.primaryActionUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${FEATURED_VIDEO_SHOWCASE.primaryActionLabel} on YouTube`}
                className="group relative flex min-h-[210px] items-center justify-center overflow-hidden border-b border-slate-800/80 bg-[#0b0f17] p-6 lg:col-span-5 lg:min-h-[240px] lg:border-r lg:border-b-0"
              >
                <svg
                  viewBox="0 0 420 220"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <rect width="420" height="220" fill="#0b0f17" />
                  {/* Subtle cinema aspect frame & safe-area guides */}
                  <rect
                    x="22"
                    y="22"
                    width="376"
                    height="176"
                    rx="4"
                    stroke="#334155"
                    strokeOpacity="0.6"
                    strokeDasharray="4 5"
                  />
                  <path
                    d="M22 44 V22 H44 M376 22 H398 V44 M22 176 V198 H44 M376 198 H398 V176"
                    stroke="#f59e0b"
                    strokeOpacity="0.75"
                    strokeWidth="1.6"
                  />
                  {/* Subtle widescreen letterbox datum lines */}
                  <line x1="22" y1="54" x2="398" y2="54" stroke="#1e293b" strokeWidth="1" />
                  <line x1="22" y1="166" x2="398" y2="166" stroke="#1e293b" strokeWidth="1" />
                  {/* Ambient radial glow */}
                  <circle cx="210" cy="110" r="68" fill="#f59e0b" fillOpacity="0.06" />
                  <circle cx="210" cy="110" r="46" stroke="#38bdf8" strokeOpacity="0.22" strokeWidth="1" />
                  <text
                    x="36"
                    y="42"
                    fill="#94a3b8"
                    fontFamily="monospace"
                    fontSize="9.5"
                    letterSpacing="1.4"
                  >
                    REC · 4K CINEMA · SW NEBRASKA
                  </text>
                  <text
                    x="36"
                    y="186"
                    fill="#38bdf8"
                    fontFamily="monospace"
                    fontSize="9.5"
                    letterSpacing="1.2"
                  >
                    YOUTUBE · @THEOCTOBERSUN
                  </text>
                </svg>

                <span className="relative z-10 inline-flex h-15 w-15 items-center justify-center rounded-full border border-amber-400/70 bg-[#121826]/95 text-amber-400 shadow-[0_0_28px_rgba(245,158,11,0.22)] transition-transform duration-200 group-hover:scale-105 group-hover:border-amber-300 group-hover:text-amber-300">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
              </a>

              {/* Featured Video Details & Actions */}
              <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-300">
                      <Film className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>{FEATURED_VIDEO_SHOWCASE.badge}</span>
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase">
                      {FEATURED_VIDEO_SHOWCASE.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                    {FEATURED_VIDEO_SHOWCASE.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {FEATURED_VIDEO_SHOWCASE.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                  <a
                    href={FEATURED_VIDEO_SHOWCASE.primaryActionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-500"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>{FEATURED_VIDEO_SHOWCASE.primaryActionLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={FEATURED_VIDEO_SHOWCASE.secondaryActionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-700/90 bg-[#0b0f17]/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/60 hover:text-sky-300"
                  >
                    <span>{FEATURED_VIDEO_SHOWCASE.secondaryActionLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* Real Portfolio Grid OR Dignified Architectural Showcase Plates */}
        {hasRealMedia ? (
          filteredItems.length > 0 ? (
            <div className={`${showFeaturedVideo ? 'mt-6' : 'mt-10'} grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
              {filteredItems.map((item) => (
                <RealPortfolioCard
                  key={item.id}
                  item={item}
                  onOpenLightbox={setLightboxItem}
                />
              ))}
            </div>
          ) : (
            <div className={`gunmetal-card ${showFeaturedVideo ? 'mt-6' : 'mt-10'} rounded-xl p-8 text-center`}>
              <p className="text-sm text-slate-300">
                No published entries in <span className="font-semibold text-amber-300">{activeFilter}</span> yet.
              </p>
            </div>
          )
        ) : (
          <div className={`${showFeaturedVideo ? 'mt-6' : 'mt-10'} grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
            {filteredPlates.map((plate) => (
              <article
                key={plate.id}
                className="gunmetal-card gunmetal-card-interactive flex flex-col overflow-hidden rounded-xl"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-800/80 bg-[#0b0f17]">
                  <DisciplineSchematic type={plate.schematic} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-amber-400 uppercase">{plate.category}</span>
                      <span className="text-slate-500">{plate.code}</span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold tracking-tight text-slate-100">
                      {plate.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{plate.subtitle}</p>
                  </div>

                  <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                    <ul className="flex flex-wrap gap-1.5">
                      {plate.deliverables.map((item) => (
                        <li
                          key={item}
                          className="rounded border border-slate-800 bg-[#0b0f17]/80 px-2.5 py-0.5 font-mono text-[10.5px] text-slate-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    {plate.actionLabel && plate.actionUrl ? (
                      <a
                        href={plate.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#0b0f17]/80 px-3 py-1.5 text-xs font-medium text-sky-300 transition-colors hover:border-amber-500/60 hover:text-amber-300"
                      >
                        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        <span>{plate.actionLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!hasRealMedia ? (
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-lg border border-slate-800/80 bg-[#121826]/65 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              <span className="font-mono text-sky-400">PORTFOLIO ARCHIVE ·</span> Looking for
              relevant examples of rural P2P installs, live stream setups, or recent shoots? Reach
              out below and Shane will share work matched to your project.
            </p>
            <a
              href="#contact"
              className="shrink-0 font-mono text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300"
            >
              Request samples &rarr;
            </a>
          </div>
        ) : null}
      </div>

      {/* Lightbox modal for local images when portfolio media is added */}
      {lightboxItem && lightboxItem.imageSrc ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="gunmetal-card relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 bg-[#0b0f17]/90 text-slate-200 hover:border-amber-500 hover:text-amber-400"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.imageSrc}
              alt={lightboxItem.imageAlt ?? lightboxItem.title}
              className="max-h-[72vh] w-full object-contain bg-[#0b0f17]"
            />
            <div className="border-t border-slate-800 p-4">
              <p className="font-mono text-[11px] text-amber-400 uppercase">
                {lightboxItem.category}
                {lightboxItem.location ? ` · ${lightboxItem.location}` : ''}
              </p>
              <h3 className="mt-1 text-base font-semibold text-slate-100">{lightboxItem.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{lightboxItem.summary}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
