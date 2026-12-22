import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  RotateCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { Student, StudyResult } from '../types';

interface ResultsViewProps {
  result: StudyResult;
  student: Student;
  initialTab: 'answer' | 'summary' | 'quiz';
  onBackToArena: () => void;
  onQuizGraded: (resultId: string, pctScore: number, correctCount: number) => void;
}

export function ResultsView({
  result,
  student,
  initialTab,
  onBackToArena,
  onQuizGraded,
}: ResultsViewProps) {
  const [activeTab, setActiveTab] = useState<'answer' | 'summary' | 'quiz'>(initialTab);
  const [flippedIndices, setFlippedIndices] = useState<Record<number, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setFlippedIndices({});
    setSelectedAnswers({});
    setIsSubmitted(false);
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [result.id, initialTab]);

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeak = () => {
    if (!window.speechSynthesis) return;
    if (isSpeaking || window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = [result.topicTitle, ...(result.answerParagraphs || [])].join('. ');
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleExport = () => {
    const lines = [
      'EDUBOT STUDIO REPORT',
      `Student: ${student.name} (${student.id})`,
      `Course: ${student.course} · Goal: ${student.goal}`,
      `Topic: ${result.topicTitle}`,
      `Generated: ${result.timestamp}${result.materialName ? ` · Source: ${result.materialName}` : ''}`,
      '',
      '=== EXPLANATION ===',
      ...(result.answerParagraphs || []),
      '',
      `Key Concepts: ${(result.concepts || []).join(', ')}`,
      '',
      '=== SUMMARY ===',
      result.summary?.overview || '',
      '',
      ...(result.summary?.bullets || []).map((b, i) => `${i + 1}. ${b}`),
      '',
      '=== PRACTICE QUIZ ===',
      ...(result.quiz || []).flatMap((q, i) => [
        `Q${i + 1}. ${q.question}`,
        ...q.options.map((o, oi) => `   ${String.fromCharCode(65 + oi)}) ${o}`),
        `   Answer: ${q.options[q.correctIndex]}`,
        `   Note: ${q.explanation}`,
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EduBot_${result.topicTitle.replace(/[^a-z0-9]+/gi, '_').slice(0, 36)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleCard = (idx: number) => {
    setFlippedIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleQuizSubmit = () => {
    if (!result.quiz?.length) return;
    let correct = 0;
    result.quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) correct += 1;
    });
    const pct = Math.round((correct / result.quiz.length) * 100);
    setIsSubmitted(true);
    onQuizGraded(result.id, pct, correct);
  };

  const handleQuizRetake = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const quizCorrectCount = result.quiz.reduce(
    (acc, q, idx) => acc + (selectedAnswers[idx] === q.correctIndex ? 1 : 0),
    0
  );
  const quizPct = result.quiz.length ? Math.round((quizCorrectCount / result.quiz.length) * 100) : 0;

  return (
    <section className="glass-card animate-enter overflow-hidden rounded-[30px]">
      {/* Atmospheric Header Band */}
      <div className="border-b border-[var(--hairline)] bg-gradient-to-br from-[var(--accent-soft)] via-transparent to-[var(--amber-soft)]/50 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--emerald)]">Study Pack Ready</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{result.timestamp}</span>
              <span aria-hidden="true">·</span>
              <span>{result.materialName ?? 'Direct question'}</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {result.topicTitle}
            </h2>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToArena}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-solid)]/80 px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Arena</span>
            </button>
            <button
              type="button"
              onClick={toggleSpeak}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-solid)]/80 px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {isSpeaking ? (
                <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  <span className="h-full w-[2.5px] rounded-full bg-[var(--accent)] animate-wave-1" />
                  <span className="h-full w-[2.5px] rounded-full bg-[var(--accent)] animate-wave-2" />
                  <span className="h-full w-[2.5px] rounded-full bg-[var(--accent)] animate-wave-3" />
                </span>
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
              <span>{isSpeaking ? 'Stop Audio' : 'Listen'}</span>
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="accent-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Notes</span>
            </button>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div
          className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[var(--surface-solid)]/70 p-1 backdrop-blur-md"
          role="tablist"
          aria-label="Study result sections"
        >
          {(
            [
              { id: 'answer', label: 'Explanation' },
              { id: 'summary', label: 'Summary & Flashcards' },
              { id: 'quiz', label: `Quiz (${result.quiz.length})` },
            ] as Array<{ id: 'answer' | 'summary' | 'quiz'; label: string }>
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[var(--surface-solid)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 sm:p-8 pt-1 sm:pt-2">

      {/* Tab 1: Explanation */}
      {activeTab === 'answer' && (
        <div className="animate-enter mt-7 space-y-8">
          <div className="editorial-prose max-w-[72ch] space-y-4 text-[15.5px] leading-[1.78] text-[var(--ink-primary)]">
            {result.answerParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {result.concepts.length > 0 && (
            <div className="border-t border-[var(--hairline)] pt-6">
              <h3 className="text-xs font-semibold text-[var(--ink-muted)]">
                Key concepts referenced
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {result.concepts.join('  ·  ')}
              </p>
            </div>
          )}

          {result.citations.length > 0 && (
            <div className="border-t border-[var(--hairline)] pt-6">
              <h3 className="mb-3.5 text-xs font-semibold text-[var(--ink-muted)]">
                Matched excerpts from {result.materialName ?? 'your document'}
              </h3>
              <div className="space-y-3">
                {result.citations.map((quote, idx) => (
                  <blockquote
                    key={idx}
                    className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-canvas)] px-5 py-4 text-sm italic leading-relaxed text-[var(--ink-secondary)]"
                  >
                    “{quote}”
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Summary & Flashcards */}
      {activeTab === 'summary' && (
        <div className="animate-enter mt-7 space-y-9">
          <div className="max-w-[72ch]">
            <h3 className="text-xs font-semibold text-[var(--accent)]">Executive Overview</h3>
            <p className="font-display mt-2 text-lg leading-relaxed text-[var(--ink-primary)] sm:text-xl">
              {result.summary.overview}
            </p>
          </div>

          <div className="border-t border-[var(--hairline)] pt-6">
            <h3 className="mb-4 text-xs font-semibold text-[var(--ink-muted)]">
              Key revision takeaways
            </h3>
            <ol className="space-y-3">
              {result.summary.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  <span className="font-mono mt-0.5 text-xs font-semibold tabular-nums text-[var(--accent)]">
                    0{idx + 1}.
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-[var(--hairline)] pt-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[var(--ink-muted)]">
                Interactive flashcards
              </h3>
              <span className="text-xs text-[var(--ink-muted)]">Click any card to flip</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {result.summary.flashcards.map((card, idx) => {
                const flipped = Boolean(flippedIndices[idx]);
                return (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    aria-label={`Flashcard ${idx + 1}: ${flipped ? 'showing answer' : 'showing prompt'}`}
                    onClick={() => toggleCard(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCard(idx);
                      }
                    }}
                    className="perspective-1000 h-44 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xl"
                  >
                    <div
                      className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                        flipped ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Front */}
                      <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] p-5">
                        <div className="flex items-center justify-between text-[11px] font-medium text-[var(--ink-muted)]">
                          <span className="font-mono tabular-nums">Card 0{idx + 1}</span>
                          <span className="inline-flex items-center gap-1">
                            <RotateCw className="h-3 w-3" /> Prompt
                          </span>
                        </div>
                        <p className="font-display text-base font-medium leading-snug text-[var(--ink-primary)]">
                          {card.front}
                        </p>
                        <span className="text-[11px] text-[var(--accent)]">Tap to reveal</span>
                      </div>

                      {/* Back */}
                      <div className="flashcard-back-surface backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-xl p-5 text-white shadow-[var(--shadow-card)]">
                        <div className="flex items-center justify-between text-[11px] font-medium text-white/80">
                          <span className="font-mono tabular-nums">Card 0{idx + 1}</span>
                          <span>Answer</span>
                        </div>
                        <p className="overflow-y-auto text-sm leading-relaxed text-white">
                          {card.back}
                        </p>
                        <span className="text-[11px] text-white/75">Tap to return</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Quiz */}
      {activeTab === 'quiz' && (
        <div className="animate-enter mt-7">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                Comprehension Check
              </h3>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Choose the best answer for each question, then submit to grade and earn XP.
              </p>
            </div>
            {isSubmitted && (
              <div className="text-right">
                <p className="font-mono text-xl font-semibold tabular-nums text-[var(--ink-primary)]">
                  {quizCorrectCount}/{result.quiz.length} · {quizPct}%
                </p>
                <p className="text-xs font-medium text-[var(--emerald)]">
                  Graded · +{quizCorrectCount * 15 + 10} XP
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {result.quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[qIdx];
              const isQCorrect = chosen === q.correctIndex;
              return (
                <div
                  key={qIdx}
                  className="border-t border-[var(--hairline)] pt-5 first:border-t-0 first:pt-0"
                >
                  <p className="font-mono text-xs font-medium tabular-nums text-[var(--ink-muted)]">
                    Question 0{qIdx + 1}
                  </p>
                  <h4 className="mt-1.5 text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
                    {q.question}
                  </h4>

                  <div className="mt-3.5 grid gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = chosen === oIdx;
                      const isRight = oIdx === q.correctIndex;

                      let cls =
                        'border-[var(--hairline-strong)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent)]/60';

                      if (!isSubmitted && isPicked) {
                        cls =
                          'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]';
                      } else if (isSubmitted) {
                        if (isRight) {
                          cls =
                            'border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--ink-primary)]';
                        } else if (isPicked && !isRight) {
                          cls =
                            'border-[var(--rose)] bg-[var(--rose-soft)] text-[var(--ink-primary)]';
                        } else {
                          cls =
                            'border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-muted)] opacity-65';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isSubmitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                          }
                          className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-default ${cls}`}
                        >
                          <span className="font-mono mt-0.5 text-xs font-semibold text-[var(--ink-muted)]">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span className="flex-1 leading-relaxed">{opt}</span>
                          {isSubmitted && isRight && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" />
                          )}
                          {isSubmitted && isPicked && !isRight && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <p
                      className={`mt-3 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                        isQCorrect
                          ? 'bg-[var(--emerald-soft)] text-[var(--ink-primary)]'
                          : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      <span className="mr-1.5 font-semibold">
                        {isQCorrect ? 'Correct:' : 'Explanation:'}
                      </span>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-5">
            {!isSubmitted ? (
              <button
                type="button"
                onClick={handleQuizSubmit}
                disabled={Object.keys(selectedAnswers).length === 0}
                className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit Answers
              </button>
            ) : (
              <button
                type="button"
                onClick={handleQuizRetake}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <RotateCw className="h-4 w-4" />
                <span>Retake Quiz</span>
              </button>
            )}
            {!isSubmitted && (
              <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                {Object.keys(selectedAnswers).length} of {result.quiz.length} answered
              </span>
            )}
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
