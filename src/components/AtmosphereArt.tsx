import type { VibePreset } from './VibeBar';

interface AtmosphereArtProps {
  vibe?: VibePreset;
  isDark?: boolean;
  compact?: boolean;
}

const PALETTES: Record<
  VibePreset,
  {
    sky0: string;
    sky1: string;
    sky2: string;
    sun0: string;
    sun1: string;
    hillFar: string;
    hillMid: string;
    hillNear: string;
    desk0: string;
    desk1: string;
    book1: string;
    book2: string;
    book3: string;
    leaf0: string;
    leaf1: string;
    leaf2: string;
    pot: string;
    potRim: string;
  }
> = {
  ocean: {
    sky0: '#fef3c7',
    sky1: '#dbeafe',
    sky2: '#99f6e4',
    sun0: '#fbbf24',
    sun1: '#fb923c',
    hillFar: '#2dd4bf',
    hillMid: '#0d9488',
    hillNear: '#0f4c5c',
    desk0: '#fef3e2',
    desk1: '#e6ccb2',
    book1: '#0f766e',
    book2: '#d97706',
    book3: '#1d4ed8',
    leaf0: '#10b981',
    leaf1: '#059669',
    leaf2: '#34d399',
    pot: '#b45309',
    potRim: '#d97706',
  },
  matcha: {
    sky0: '#fef9c3',
    sky1: '#dcfce7',
    sky2: '#bbf7d0',
    sun0: '#facc15',
    sun1: '#86efac',
    hillFar: '#4ade80',
    hillMid: '#15803d',
    hillNear: '#14532d',
    desk0: '#f7f3e8',
    desk1: '#dcd3bd',
    book1: '#15803d',
    book2: '#ca8a04',
    book3: '#0f766e',
    leaf0: '#22c55e',
    leaf1: '#16a34a',
    leaf2: '#4ade80',
    pot: '#a16207',
    potRim: '#ca8a04',
  },
  sunset: {
    sky0: '#ffedd5',
    sky1: '#fecdd3',
    sky2: '#f5d0fe',
    sun0: '#fb923c',
    sun1: '#f43f5e',
    hillFar: '#fb7185',
    hillMid: '#be123c',
    hillNear: '#581c45',
    desk0: '#fdf2ed',
    desk1: '#e8cfc5',
    book1: '#9f1239',
    book2: '#ea580c',
    book3: '#7e22ce',
    leaf0: '#e11d48',
    leaf1: '#be123c',
    leaf2: '#fb7185',
    pot: '#9a3412',
    potRim: '#c2410c',
  },
};

export function AtmosphereArt({ vibe = 'ocean', isDark = false, compact = false }: AtmosphereArtProps) {
  const p = PALETTES[vibe];

  if (compact) {
    return (
      <svg
        viewBox="0 0 380 180"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="bannerSun" cx="270" cy="64" r="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.sun0} stopOpacity="0.95" />
            <stop offset="55%" stopColor={p.sun1} stopOpacity="0.32" />
            <stop offset="100%" stopColor={p.sun1} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="270" cy="64" r="95" fill="url(#bannerSun)" />
        <circle cx="270" cy="64" r="24" fill={p.sun0} fillOpacity="0.92" />
        <circle cx="270" cy="64" r="38" stroke="#ffffff" strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="4 5" />
        <path
          d="M 0 135 C 70 95, 145 128, 225 96 C 295 68, 335 104, 380 86 L 380 180 L 0 180 Z"
          fill="#ffffff"
          fillOpacity="0.1"
        />
        <path
          d="M 0 156 C 90 120, 175 152, 265 118 C 325 95, 355 125, 380 112 L 380 180 L 0 180 Z"
          fill="#ffffff"
          fillOpacity="0.16"
        />
        <g fill="#ffffff" fillOpacity="0.72">
          <circle cx="118" cy="48" r="2.2" />
          <circle cx="192" cy="36" r="1.8" />
          <circle cx="332" cy="52" r="2.5" />
          <circle cx="218" cy="84" r="1.6" />
        </g>
      </svg>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-[26px] border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] p-2 shadow-[var(--shadow-card)]">
      <div className="relative overflow-hidden rounded-[20px]">
        <svg
          viewBox="0 0 640 320"
          className="block h-auto w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Illustration of a tranquil conservatory study window with layered hills, books, steaming tea, and warm light"
        >
          <defs>
            <linearGradient id={`sky-${vibe}-${isDark}`} x1="0" y1="0" x2="640" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isDark ? '#0f172a' : p.sky0} />
              <stop offset="48%" stopColor={isDark ? '#1e293b' : p.sky1} />
              <stop offset="100%" stopColor={isDark ? '#0f3a47' : p.sky2} />
            </linearGradient>
            <linearGradient id={`sun-${vibe}`} x1="468" y1="42" x2="468" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={p.sun0} />
              <stop offset="100%" stopColor={p.sun1} stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id={`halo-${vibe}`} cx="468" cy="96" r="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isDark ? p.sun0 : '#fffdf7'} stopOpacity={isDark ? '0.45' : '0.8'} />
              <stop offset="100%" stopColor={p.sun0} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`desk-${vibe}`} x1="0" y1="252" x2="640" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isDark ? '#272026' : p.desk0} />
              <stop offset="100%" stopColor={isDark ? '#1a161c' : p.desk1} />
            </linearGradient>
            <clipPath id="conservatoryClip">
              <rect x="0" y="0" width="640" height="320" rx="20" />
            </clipPath>
          </defs>

          <g clipPath="url(#conservatoryClip)">
            <rect width="640" height="320" fill={`url(#sky-${vibe}-${isDark})`} />
            <circle cx="468" cy="96" r="195" fill={`url(#halo-${vibe})`} />

            {/* Soft clouds or night stars */}
            {isDark ? (
              <g fill="#fef9c3">
                <circle cx="96" cy="54" r="2" fillOpacity="0.85" />
                <circle cx="152" cy="82" r="1.5" fillOpacity="0.65" />
                <circle cx="220" cy="44" r="2.2" fillOpacity="0.9" />
                <circle cx="310" cy="68" r="1.4" fillOpacity="0.7" />
                <circle cx="378" cy="40" r="1.8" fillOpacity="0.75" />
                <circle cx="566" cy="56" r="2.1" fillOpacity="0.85" />
                <circle cx="592" cy="96" r="1.4" fillOpacity="0.6" />
              </g>
            ) : (
              <g fill="#ffffff" fillOpacity="0.78">
                <rect x="64" y="62" width="124" height="22" rx="11" />
                <rect x="102" y="46" width="68" height="26" rx="13" />
                <rect x="256" y="96" width="96" height="17" rx="8.5" />
              </g>
            )}

            {/* Sun / Luminous Moon */}
            <circle cx="468" cy="96" r="40" fill={`url(#sun-${vibe})`} />
            <circle
              cx="468"
              cy="96"
              r="58"
              stroke={p.sun0}
              strokeOpacity="0.32"
              strokeWidth="1.5"
              strokeDasharray="5 6"
            />

            {/* Diagonal translucent sunbeams */}
            {!isDark && (
              <g fill="#ffffff" fillOpacity="0.16">
                <polygon points="400,0 520,0 280,252 140,252" />
                <polygon points="535,0 605,0 440,252 365,252" />
              </g>
            )}

            {/* 3-Layer Landscape Hills */}
            <path
              d="M 0 212 C 95 154, 195 190, 295 162 C 405 130, 520 172, 640 150 L 640 320 L 0 320 Z"
              fill={p.hillFar}
              fillOpacity={isDark ? '0.45' : '0.58'}
            />
            <path
              d="M 0 232 C 120 184, 230 220, 355 186 C 470 156, 560 198, 640 182 L 640 320 L 0 320 Z"
              fill={p.hillMid}
              fillOpacity={isDark ? '0.68' : '0.82'}
            />
            <path
              d="M 0 248 C 140 218, 260 246, 390 214 C 500 188, 575 224, 640 212 L 640 320 L 0 320 Z"
              fill={p.hillNear}
            />

            {/* Arched conservatory window */}
            <path
              d="M 26 252 L 26 112 C 26 48, 86 18, 162 18 L 478 18 C 554 18, 614 48, 614 112 L 614 252"
              stroke="#ffffff"
              strokeOpacity={isDark ? '0.26' : '0.78'}
              strokeWidth="7"
              fill="none"
            />
            <line
              x1="320"
              y1="18"
              x2="320"
              y2="252"
              stroke="#ffffff"
              strokeOpacity={isDark ? '0.18' : '0.55'}
              strokeWidth="3.5"
            />

            {/* Botanical leaves */}
            <g>
              <path d="M 556 252 C 556 206, 578 168, 610 140" stroke={p.leaf1} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 564 220 C 536 208, 522 184, 530 166 C 548 168, 568 188, 566 212 Z" fill={p.leaf0} />
              <path d="M 578 192 C 554 178, 548 152, 558 136 C 578 142, 590 166, 582 188 Z" fill={p.leaf1} />
              <path d="M 572 226 C 596 216, 618 206, 630 188 C 608 182, 586 198, 574 218 Z" fill={p.leaf2} />
              <path d="M 588 186 C 608 176, 624 156, 634 140 C 612 136, 594 156, 586 178 Z" fill={p.leaf0} />
            </g>

            {/* Wooden windowsill */}
            <rect x="0" y="252" width="640" height="68" fill={`url(#desk-${vibe})`} />
            <line x1="0" y1="252" x2="640" y2="252" stroke="#ffffff" strokeOpacity={isDark ? '0.2' : '0.88'} strokeWidth="2" />

            {/* Stacked hardcover books */}
            <g>
              <rect x="68" y="226" width="144" height="26" rx="4" fill={p.book1} />
              <rect x="82" y="232" width="116" height="14" rx="2" fill="#f8fafc" fillOpacity="0.92" />
              <rect x="84" y="204" width="122" height="22" rx="4" fill={p.book2} />
              <rect x="96" y="209" width="98" height="12" rx="2" fill="#fef3c7" fillOpacity="0.9" />
              <rect x="98" y="184" width="98" height="20" rx="4" fill={p.book3} />
              <line x1="114" y1="194" x2="180" y2="194" stroke="#ffffff" strokeOpacity="0.82" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Open study journal with subtle glow */}
            <g transform="translate(260, 234)">
              <path d="M 0 18 Q 38 6 76 18 L 76 46 Q 38 36 0 46 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              <path d="M 76 18 Q 114 6 152 18 L 152 46 Q 114 36 76 46 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="16" y1="26" x2="60" y2="25" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="34" x2="52" y2="33" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="90" y1="25" x2="134" y2="26" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="90" y1="33" x2="126" y2="34" stroke={p.book1} strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Steaming ceramic mug */}
            <g transform="translate(466, 210)">
              <path d="M 38 14 C 52 14, 52 34, 38 34" stroke="#ffffff" strokeWidth="4" fill="none" />
              <path d="M 4 8 L 40 8 L 36 42 C 35.5 46, 32 48, 28 48 L 16 48 C 12 48, 8.5 46, 8 42 Z" fill="#ffffff" />
              <ellipse cx="22" cy="8" rx="18" ry="4" fill="#e2e8f0" />
              <ellipse cx="22" cy="8.5" rx="14" ry="2.6" fill="#78350f" fillOpacity="0.72" />
              <path
                d="M 16 -2 C 12 -12, 20 -18, 16 -28"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-steam"
              />
              <path
                d="M 27 -4 C 23 -14, 31 -22, 27 -32"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-steam"
                style={{ animationDelay: '1.1s' }}
              />
            </g>

            {/* Terracotta pot */}
            <path d="M 538 246 L 582 246 L 575 280 C 574 284, 571 286, 566 286 L 552 286 C 547 286, 544 284, 543 280 Z" fill={p.pot} />
            <rect x="534" y="240" width="52" height="8" rx="3" fill={p.potRim} />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent px-5 py-4 text-white">
          <p className="font-display text-sm italic sm:text-base">
            “Calm curiosity turns difficult ideas into lasting intuition.”
          </p>
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-white/85">
            {isDark ? 'Twilight' : 'Sunlit'} · {vibe}
          </span>
        </div>
      </div>
    </div>
  );
}
