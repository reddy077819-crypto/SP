export function GeometricDiagram() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-elevated)] p-6 sm:p-8"
      aria-hidden="true"
    >
      <div className="mb-4 flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
        <span className="font-mono tabular-nums">f(x) = σ(W · x + b)</span>
        <span>Concept Synthesis Map</span>
      </div>

      <svg
        viewBox="0 0 560 220"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle coordinate grid */}
        <g className="stroke-slate-900/[0.06] dark:stroke-slate-100/[0.07]" strokeWidth="1">
          {[40, 80, 120, 160, 200].map((y) => (
            <line key={`h-${y}`} x1="20" y1={y} x2="540" y2={y} />
          ))}
          {[60, 140, 220, 300, 380, 460].map((x) => (
            <line key={`v-${x}`} x1={x} y1="18" x2={x} y2="202" />
          ))}
        </g>

        {/* Smooth analytical wave curves */}
        <path
          d="M 20 164 C 110 164, 150 48, 280 48 C 410 48, 450 156, 540 156"
          className="stroke-[var(--accent)]"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 20 148 C 120 132, 200 100, 280 96 C 360 92, 430 62, 540 58"
          className="stroke-[var(--emerald)]"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />

        {/* Area fill under primary curve */}
        <path
          d="M 20 164 C 110 164, 150 48, 280 48 C 410 48, 450 156, 540 156 L 540 202 L 20 202 Z"
          className="fill-[var(--accent-soft)]"
        />

        {/* Connecting synthesis edges */}
        <g className="stroke-slate-900/20 dark:stroke-slate-100/25" strokeWidth="1.2">
          <line x1="112" y1="138" x2="280" y2="48" />
          <line x1="280" y1="48" x2="438" y2="124" />
          <line x1="280" y1="48" x2="280" y2="96" strokeDasharray="3 3" />
          <line x1="112" y1="138" x2="280" y2="96" />
          <line x1="280" y1="96" x2="438" y2="66" />
        </g>

        {/* Highlighted equilibrium & concept nodes */}
        <g>
          <circle cx="112" cy="138" r="11" className="fill-[var(--surface-elevated)] stroke-[var(--accent)]" strokeWidth="2" />
          <circle cx="112" cy="138" r="3.5" className="fill-[var(--accent)]" />
          <text x="112" y="172" textAnchor="middle" className="fill-[var(--ink-secondary)] font-sans text-[11px] font-medium">
            01. Source Input
          </text>

          <circle cx="280" cy="48" r="13" className="fill-[var(--accent)]" />
          <circle cx="280" cy="48" r="4.5" className="fill-white" />
          <text x="280" y="26" textAnchor="middle" className="fill-[var(--ink-primary)] font-sans text-[11px] font-semibold">
            02. Concept Core
          </text>

          <circle cx="280" cy="96" r="7" className="fill-[var(--surface-elevated)] stroke-[var(--emerald)]" strokeWidth="2" />
          <text x="280" y="122" textAnchor="middle" className="fill-[var(--ink-muted)] font-mono text-[10px]">
            Δ Recall
          </text>

          <circle cx="438" cy="124" r="11" className="fill-[var(--surface-elevated)] stroke-[var(--accent)]" strokeWidth="2" />
          <circle cx="438" cy="124" r="3.5" className="fill-[var(--accent)]" />
          <text x="438" y="158" textAnchor="middle" className="fill-[var(--ink-secondary)] font-sans text-[11px] font-medium">
            03. Flashcards
          </text>

          <circle cx="438" cy="66" r="9" className="fill-[var(--surface-elevated)] stroke-[var(--emerald)]" strokeWidth="2" />
          <circle cx="438" cy="66" r="3" className="fill-[var(--emerald)]" />
          <text x="438" y="45" textAnchor="middle" className="fill-[var(--emerald)] font-sans text-[11px] font-medium">
            04. Mastery Check
          </text>
        </g>
      </svg>

      <div className="mt-5 grid grid-cols-3 gap-4 border-t border-[var(--hairline)] pt-4 text-xs">
        <div>
          <p className="font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">4 Stages</p>
          <p className="text-[var(--ink-muted)]">Structured study flow</p>
        </div>
        <div>
          <p className="font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">PDF + Live</p>
          <p className="text-[var(--ink-muted)]">Works with or without files</p>
        </div>
        <div>
          <p className="font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">Active Recall</p>
          <p className="text-[var(--ink-muted)]">Flashcards &amp; graded quiz</p>
        </div>
      </div>
    </div>
  );
}
