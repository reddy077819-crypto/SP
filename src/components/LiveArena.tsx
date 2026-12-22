import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Loader2,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import type { ArenaQuestion, ArenaTopic, Difficulty } from '../types';

interface LiveArenaProps {
  question: ArenaQuestion | null;
  topic: ArenaTopic;
  difficulty: Difficulty;
  streak: number;
  correctCount: number;
  totalCount: number;
  isLoading: boolean;
  error: string;
  onTopicChange: (topic: ArenaTopic) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onAnswer: (isCorrect: boolean) => void;
  onNextQuestion: (useAi: boolean) => void;
  onExplainTopic: (topicQuery: string) => void;
}

const TOPIC_TABS: Array<{ id: ArenaTopic; label: string }> = [
  { id: 'auto', label: 'My Course' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'cs', label: 'CS & Algo' },
  { id: 'science', label: 'Science' },
  { id: 'math', label: 'Math' },
];

export function LiveArena({
  question,
  topic,
  difficulty,
  streak,
  correctCount,
  totalCount,
  isLoading,
  error,
  onTopicChange,
  onDifficultyChange,
  onAnswer,
  onNextQuestion,
  onExplainTopic,
}: LiveArenaProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const resetLocalState = () => {
    setSelectedIndex(null);
    setShowHint(false);
  };

  const handleOptionClick = (idx: number) => {
    if (selectedIndex !== null || !question) return;
    setSelectedIndex(idx);
    onAnswer(idx === question.correctIndex);
  };

  const handleNext = (useAi: boolean) => {
    resetLocalState();
    onNextQuestion(useAi);
  };

  const handleTopic = (nextTopic: ArenaTopic) => {
    resetLocalState();
    onTopicChange(nextTopic);
  };

  const handleDifficulty = (nextDiff: Difficulty) => {
    resetLocalState();
    onDifficultyChange(nextDiff);
  };

  const isAnswered = selectedIndex !== null;
  const isCorrect = isAnswered && question !== null && selectedIndex === question.correctIndex;
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : null;

  const ringRadius = 18;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - (accuracy ?? 0) / 100);

  return (
    <section className="glass-card animate-enter rounded-3xl p-6 sm:p-8">
      {/* Header row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-[var(--accent)]">
            Interactive Practice · No PDF Required
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Live Question Arena
          </h2>
        </div>

        <div className="flex items-center gap-5 text-sm">
          <div>
            <p className="font-mono text-lg font-semibold tabular-nums text-[var(--ink-primary)]">
              {streak}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">Streak</p>
          </div>
          <div className="h-8 w-px bg-[var(--hairline)]" aria-hidden="true" />
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90" aria-hidden="true">
              <circle
                cx="22"
                cy="22"
                r={ringRadius}
                fill="none"
                className="stroke-[var(--surface-subtle)]"
                strokeWidth="4"
              />
              <circle
                cx="22"
                cy="22"
                r={ringRadius}
                fill="none"
                className="stroke-[var(--accent)] transition-all duration-500"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                strokeDashoffset={accuracy === null ? ringCirc : ringOffset}
              />
            </svg>
            <div>
              <p className="font-mono text-lg font-semibold tabular-nums text-[var(--ink-primary)]">
                {correctCount}/{totalCount}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                {accuracy !== null ? `${accuracy}% accuracy` : 'Accuracy'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1"
          role="tablist"
          aria-label="Practice subject"
        >
          {TOPIC_TABS.map((tab) => {
            const active = topic === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTopic(tab.id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[var(--surface-elevated)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="arena-difficulty" className="sr-only">
            Difficulty
          </label>
          <select
            id="arena-difficulty"
            value={difficulty}
            onChange={(e) => handleDifficulty(e.target.value as Difficulty)}
            className="rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
          >
            <option value="all">All levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleNext(true)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-subtle)] disabled:opacity-55"
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            <span>Fresh Question</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-lg bg-[var(--rose-soft)] px-4 py-3 text-sm font-medium text-[var(--rose)]"
        >
          {error}
        </div>
      )}

      {/* Question Canvas */}
      <div className="mt-7">
        {isLoading ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl bg-[var(--surface-canvas)] px-6 py-12 text-center">
            <Loader2 className="mb-3 h-6 w-6 animate-spin text-[var(--accent)]" />
            <p className="text-sm font-medium text-[var(--ink-primary)]">
              Drafting a fresh question…
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Calibrated to your selected topic and difficulty
            </p>
          </div>
        ) : question ? (
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--ink-secondary)]">{question.tag}</span>
              <span aria-hidden="true">·</span>
              <span>{question.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>{question.source === 'ai' ? 'Generated live' : 'Curated drill'}</span>
            </div>

            <h3 className="font-display max-w-3xl text-xl font-medium leading-snug text-[var(--ink-primary)] sm:text-2xl">
              {question.question}
            </h3>

            <div className="mt-6 grid gap-3">
              {question.options.map((opt, idx) => {
                const isSelected = selectedIndex === idx;
                const isOptionCorrect = idx === question.correctIndex;
                let stateClasses =
                  'border-[var(--hairline-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent)]/60 hover:bg-[var(--accent-soft)]/50';

                if (isAnswered) {
                  if (isOptionCorrect) {
                    stateClasses =
                      'border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--ink-primary)]';
                  } else if (isSelected && !isOptionCorrect) {
                    stateClasses =
                      'border-[var(--rose)] bg-[var(--rose-soft)] text-[var(--ink-primary)]';
                  } else {
                    stateClasses =
                      'border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-muted)] opacity-65';
                  }
                }

                return (
                  <button
                    key={`${idx}-${opt.slice(0, 12)}`}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(idx)}
                    className={`flex w-full items-start gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-default ${stateClasses}`}
                  >
                    <span className="font-mono mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-xs font-semibold text-[var(--ink-secondary)]">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 leading-relaxed font-medium">{opt}</span>
                    {isAnswered && isOptionCorrect && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" />
                    )}
                    {isAnswered && isSelected && !isOptionCorrect && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Hint */}
            {showHint && !isAnswered && (
              <div className="mt-4 rounded-xl bg-[var(--amber-soft)] px-4 py-3 text-sm text-[var(--ink-primary)]">
                <span className="mr-2 font-semibold text-[var(--amber)]">Hint:</span>
                {question.hint}
              </div>
            )}

            {/* Answer Explanation */}
            {isAnswered && (
              <div
                className={`mt-5 rounded-xl px-4 py-4 text-sm ${
                  isCorrect ? 'bg-[var(--emerald-soft)]' : 'bg-[var(--rose-soft)]'
                }`}
              >
                <p
                  className={`font-semibold ${
                    isCorrect ? 'text-[var(--emerald)]' : 'text-[var(--rose)]'
                  }`}
                >
                  {isCorrect ? 'Correct answer · +25 XP' : 'Not quite — review the concept below'}
                </p>
                <p className="mt-1.5 leading-relaxed text-[var(--ink-primary)]">
                  {question.explanation}
                </p>
              </div>
            )}

            {/* Actions Footer */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isAnswered}
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--hairline-strong)] bg-transparent px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] disabled:opacity-45"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onExplainTopic(question.deepTopic || question.question)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--hairline-strong)] bg-transparent px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Deep Dive Guide</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleNext(false)}
                className="accent-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <span>Next Question</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
