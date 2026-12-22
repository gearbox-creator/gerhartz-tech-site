export function HeroBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle blueprint grid */}
      <div
        className="architectural-grid absolute inset-0 opacity-85"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 32%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 32%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)',
        }}
      />

      {/* Restrained copper & steel-blue atmospheric washes */}
      <div
        className="absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217,119,6,0.14) 0%, rgba(56,189,248,0.06) 48%, transparent 75%)',
        }}
      />

      {/* Precision signal & RF topology SVG */}
      <svg
        className="absolute inset-0 h-full w-full opacity-90"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="gt-link-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gt-link-steel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal architectural datum lines */}
        <line x1="0" y1="144" x2="1440" y2="144" stroke="#94a3b8" strokeOpacity="0.07" />
        <line x1="0" y1="576" x2="1440" y2="576" stroke="#94a3b8" strokeOpacity="0.06" />

        {/* Wireless P2P / PtMP link arcs across upper-right quadrant */}
        <path
          d="M780 510 Q 1040 175 1350 250"
          stroke="url(#gt-link-amber)"
          strokeWidth="1.4"
          strokeDasharray="6 6"
        />
        <path
          d="M620 580 Q 980 260 1390 385"
          stroke="url(#gt-link-steel)"
          strokeWidth="1.2"
        />
        <path
          d="M84 480 Q 340 240 610 340"
          stroke="url(#gt-link-steel)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />

        {/* Subtle RF concentric arcs at right telemetry node */}
        <g transform="translate(1196, 214)">
          <circle r="36" stroke="#f59e0b" strokeOpacity="0.16" strokeWidth="1" />
          <circle r="76" stroke="#f59e0b" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="4 6" />
          <circle r="124" stroke="#38bdf8" strokeOpacity="0.08" strokeWidth="1" />
          <circle r="3.5" fill="#f59e0b" fillOpacity="0.7" />
          <path d="M-12 0 H-5 M5 0 H12 M0 -12 V-5 M0 5 V12" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1" />
        </g>

        {/* Secondary waypoint node */}
        <g transform="translate(972, 336)">
          <circle r="20" stroke="#38bdf8" strokeOpacity="0.18" strokeWidth="1" />
          <circle r="3" fill="#38bdf8" fillOpacity="0.65" />
        </g>

        {/* Subtle structural registration crosshairs */}
        <g stroke="#64748b" strokeOpacity="0.24" strokeWidth="1">
          <path d="M120 138 V150 M114 144 H126" />
          <path d="M1320 138 V150 M1314 144 H1326" />
          <path d="M120 570 V582 M114 576 H126" />
          <path d="M1320 570 V582 M1314 576 H1326" />
        </g>
      </svg>
    </div>
  );
}
