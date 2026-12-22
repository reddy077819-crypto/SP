import { CheckCircle2, Loader2 } from 'lucide-react';

interface ProcessingStageProps {
  activeStep: number;
  percent: number;
  materialName: string | null;
}

const STEPS = [
  {
    title: 'Context ingestion & framing',
    desc: 'Reading your question and any attached PDF or study notes',
  },
  {
    title: 'Core concept extraction',
    desc: 'Identifying key definitions, relationships, and structural takeaways',
  },
  {
    title: 'Synthesizing guide & flashcards',
    desc: 'Drafting clear explanation paragraphs, bullet notes, and flip cards',
  },
  {
    title: 'Building comprehension quiz',
    desc: 'Writing four targeted multiple-choice questions with explanations',
  },
];

export function ProcessingStage({ activeStep, percent, materialName }: ProcessingStageProps) {
  return (
    <section className="glass-card animate-enter rounded-[30px] p-6 sm:p-10">
      <div className="flex flex-col items-center gap-6 border-b border-[var(--hairline)] pb-8 text-center sm:flex-row sm:text-left">
        {/* Orbital synthesizing medallion */}
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
          <svg viewBox="0 0 100 100" className="h-full w-full animate-orbit" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              className="stroke-[var(--accent)]/25"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <circle cx="50" cy="6" r="4.5" className="fill-[var(--accent)]" />
            <circle cx="94" cy="50" r="3" className="fill-[var(--accent-secondary)]" />
          </svg>
          <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-[var(--accent-soft)]">
            <span className="font-mono text-lg font-semibold tabular-nums text-[var(--accent)]">
              {percent}%
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[var(--accent)]">Synthesizing Study Pack</p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Crafting your serene study guide…
          </h2>
          {materialName && (
            <p className="mt-1.5 truncate text-sm text-[var(--ink-muted)]">
              Source: <span className="font-medium text-[var(--ink-secondary)]">{materialName}</span>
            </p>
          )}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
            <div
              className="h-full origin-left rounded-full bg-[var(--accent)] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${Math.max(0.05, Math.min(1, percent / 100))})` }}
            />
          </div>
        </div>
      </div>

      <ol className="mt-6 grid gap-3 sm:grid-cols-2">
        {STEPS.map((step, idx) => {
          const isDone = idx < activeStep;
          const isRunning = idx === activeStep;
          return (
            <li
              key={step.title}
              className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-all ${
                isDone
                  ? 'border-[var(--emerald)]/35 bg-[var(--emerald-soft)]'
                  : isRunning
                  ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)]'
                  : 'border-[var(--hairline)] bg-[var(--surface-solid)]/40 opacity-55'
              }`}
            >
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5 text-[var(--emerald)]" />
                ) : isRunning ? (
                  <Loader2 className="h-4.5 w-4.5 animate-spin text-[var(--accent)]" />
                ) : (
                  <span className="font-mono text-xs text-[var(--ink-muted)]">0{idx + 1}</span>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">{step.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-muted)]">{step.desc}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
