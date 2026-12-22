import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Loader2,
  MessageSquareHeart,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import type { Student } from '../types';

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student;
  activeTopic?: string;
  activeSummary?: string;
}

const QUICK_TASKS = [
  {
    label: 'Explain simply',
    prompt: 'Explain this topic in simple, intuitive language with one everyday analogy.',
  },
  {
    label: 'Step-by-step guide',
    prompt: 'Break down the key concepts into a clear numbered step-by-step study guide.',
  },
  {
    label: 'Exam cheat sheet',
    prompt: 'Create a compact, high-yield exam cheat sheet with key definitions, formulas, and common traps.',
  },
  {
    label: '7-day study plan',
    prompt: 'Design a calm, realistic 7-day study plan to master this subject in 30 minutes a day.',
  },
  {
    label: 'Check my reasoning',
    prompt: 'Ask me one short diagnostic question so I can explain my answer and you can check my reasoning.',
  },
  {
    label: 'Harder quiz drill',
    prompt: 'Give me 3 challenging conceptual questions with short hints (hide the full answer until I reply).',
  },
];

export function AiTutorDrawer({
  isOpen,
  onClose,
  student,
  activeTopic,
  activeSummary,
}: AiTutorDrawerProps) {
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi ${student.name.trim().split(/\s+/)[0]} — I’m your AI Study Tutor. Ask me to explain a tough concept, solve a problem step by step, build a study plan, or tap any quick task below to get moving instantly.`,
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setDraft('');
    setError('');
    setIsSending(true);

    try {
      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          course: student.course,
          goal: student.goal,
          activeTopic: activeTopic ?? '',
          activeSummary: activeSummary ?? '',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach AI Study Tutor.');
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: String(data.reply || ''),
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please retry.');
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(draft);
  };

  const handleCopy = async (msg: TutorMessage) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleReset = () => {
    setError('');
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        text: `Fresh slate! What would you like to tackle next in ${student.course}?`,
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="AI Study Tutor Support"
    >
      <div
        className="fixed inset-0 bg-slate-950/35 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="animate-enter relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[var(--hairline-strong)] bg-[var(--surface-solid)] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] bg-gradient-to-br from-[var(--accent-soft)] via-transparent to-[var(--amber-soft)]/50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="accent-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                AI Study Support
              </h2>
              <p className="text-xs text-[var(--ink-muted)] truncate max-w-[260px]">
                {activeTopic ? `Context: ${activeTopic}` : `${student.course} · Ready to help`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              className="rounded-lg p-2 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Support drawer"
              className="rounded-lg p-2 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* One-Click Task Launchers */}
        <div className="border-b border-[var(--hairline)] px-5 py-3">
          <p className="mb-2 text-[11px] font-semibold text-[var(--ink-muted)]">
            Quick tasks — click to run
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_TASKS.map((task) => (
              <button
                key={task.label}
                type="button"
                disabled={isSending}
                onClick={() => {
                  const contextSuffix = activeTopic ? ` Topic: "${activeTopic}".` : '';
                  void sendMessage(`${task.prompt}${contextSuffix}`);
                }}
                className="whitespace-nowrap rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--ink-primary)] disabled:opacity-50"
              >
                {task.label}
              </button>
            ))}
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`group relative max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'accent-btn rounded-br-sm'
                    : 'border border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              {msg.role === 'assistant' && msg.id !== 'welcome' && (
                <button
                  type="button"
                  onClick={() => void handleCopy(msg)}
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  {copiedId === msg.id ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--emerald)]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              )}
            </div>
          ))}

          {isSending && (
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[var(--hairline)] bg-[var(--surface-canvas)] px-4 py-3 text-xs font-medium text-[var(--ink-muted)] w-fit">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent)]" />
              <span>Thinking through your task…</span>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-[var(--rose-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--rose)]"
            >
              {error}
            </p>
          )}
          <div ref={endRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-[var(--hairline)] bg-[var(--surface-canvas)]/70 p-4"
        >
          <div className="flex items-end gap-2">
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage(draft);
                }
              }}
              placeholder="Ask anything or paste a task to solve…"
              className="flex-1 resize-none rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-solid)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
            />
            <button
              type="submit"
              disabled={!draft.trim() || isSending}
              aria-label="Send message"
              className="accent-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-[11px] text-[var(--ink-muted)]">
            Enter to send · Shift+Enter for new line
          </p>
        </form>
      </aside>
    </div>
  );
}
