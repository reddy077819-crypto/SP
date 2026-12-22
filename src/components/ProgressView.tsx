import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { Student, StudyResult } from '../types';

interface ProgressViewProps {
  student: Student;
  xp: number;
  history: StudyResult[];
  arenaCorrect: number;
  arenaTotal: number;
  onOpenResult: (item: StudyResult) => void;
  onStartNew: () => void;
}

function RadialGauge({ value, label, sub }: { value: number | null; label: string; sub: string }) {
  const pct = value === null ? 0 : Math.max(0, Math.min(100, value));
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <div className="flex items-center gap-4 rounded-2xl bg-[var(--surface-solid)]/60 p-4 border border-[var(--hairline)]">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="42" cy="42" r={r} fill="none" className="stroke-[var(--surface-subtle)]" strokeWidth="6" />
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            className="stroke-[var(--accent)] transition-all duration-700"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">
            {value === null ? '—' : `${Math.round(pct)}%`}
          </span>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--ink-primary)]">{label}</p>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{sub}</p>
      </div>
    </div>
  );
}

export function ProgressView({
  student,
  xp,
  history,
  arenaCorrect,
  arenaTotal,
  onOpenResult,
  onStartNew,
}: ProgressViewProps) {
  const graded = history.filter((item) => typeof item.quizScore === 'number');
  const quizAverage = graded.length
    ? Math.round(graded.reduce((sum, item) => sum + (item.quizScore ?? 0), 0) / graded.length)
    : null;
  const documentCount = history.filter((item) => item.hadMaterial).length;

  const level = Math.floor(xp / 250) + 1;
  const xpInLevel = xp % 250;
  const levelPct = Math.round((xpInLevel / 250) * 100);

  // Build real 7-day study rhythm from saved timestamps
  const today = new Date();
  const dayBuckets = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const key = d.toDateString();
    const label = d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2);
    const count = history.filter((item) => new Date(item.createdAt).toDateString() === key).length;
    return { label, count, isToday: i === 6 };
  });
  const maxBucket = Math.max(2, ...dayBuckets.map((b) => b.count));

  return (
    <section className="animate-enter space-y-6">
      {/* Mastery Gauges & Weekly Rhythm */}
      <div className="glass-card rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">
              {student.course} · {student.goal}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Mastery &amp; Weekly Rhythm
            </h2>
          </div>
          <div className="sm:text-right">
            <p className="font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">
              Level {level} · {xp} XP
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              {250 - xpInLevel} XP to Level {level + 1}
            </p>
          </div>
        </div>

        {/* Radial gauges */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <RadialGauge
            value={levelPct}
            label={`Level ${level} Progress`}
            sub={`${xpInLevel} / 250 XP earned this tier`}
          />
          <RadialGauge
            value={quizAverage}
            label="Quiz Mastery Average"
            sub={
              graded.length
                ? `Across ${graded.length} graded ${graded.length === 1 ? 'quiz' : 'quizzes'}`
                : 'Complete a quiz to track accuracy'
            }
          />
        </div>

        {/* 7-Day Rhythm Visualizer */}
        <div className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-solid)]/55 p-5">
          <div className="mb-4 flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--ink-primary)]">7-Day Study Rhythm</span>
            <span className="font-mono tabular-nums text-[var(--ink-muted)]">
              {documentCount} PDFs · {arenaCorrect}/{arenaTotal} arena
            </span>
          </div>
          <div className="grid grid-cols-7 items-end gap-3 h-28">
            {dayBuckets.map((day) => {
              const heightPct = day.count > 0 ? Math.max(20, (day.count / maxBucket) * 100) : 10;
              return (
                <div key={day.label + (day.isToday ? '-t' : '')} className="flex h-full flex-col items-center justify-end gap-2">
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      title={`${day.count} session${day.count === 1 ? '' : 's'}`}
                      className={`w-full max-w-[34px] rounded-xl transition-all duration-500 ${
                        day.count > 0
                          ? 'accent-btn'
                          : 'bg-[var(--surface-subtle)]'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`font-mono text-[11px] ${
                      day.isToday
                        ? 'font-semibold text-[var(--accent)]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Saved Sessions Ledger */}
      <div className="glass-card rounded-[30px] p-6 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Saved Sessions
          </h3>
          <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
            {history.length} recorded
          </span>
        </div>

        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--surface-solid)]/55 px-6 py-12 text-center border border-[var(--hairline)]">
            <BookOpen className="mb-3 h-6 w-6 text-[var(--ink-muted)]" />
            <p className="text-sm font-medium text-[var(--ink-primary)]">
              Your archive is waiting for its first chapter
            </p>
            <p className="mt-1 max-w-sm text-xs text-[var(--ink-muted)]">
              Generate a study pack from any topic or lecture handout to keep it here for quick revision.
            </p>
            <button
              type="button"
              onClick={onStartNew}
              className="accent-btn mt-5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Open Study Lab
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--hairline)]">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenResult(item)}
                className="group -mx-2 flex w-full items-center justify-between gap-4 rounded-xl px-2 py-4 text-left transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {item.topicTitle}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                    <span className="font-mono tabular-nums">{item.timestamp}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.materialName ?? 'Direct question'}</span>
                    {typeof item.quizScore === 'number' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold tabular-nums text-[var(--emerald)]">
                          Quiz {item.quizScore}%
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
