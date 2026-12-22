import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageSquareHeart,
  Moon,
  RotateCw,
  Sun,
} from 'lucide-react';
import {
  COURSE_OPTIONS,
  FAQ_ITEMS,
  GOAL_OPTIONS,
  STUDENT_STORIES,
  STUDIO_IMAGES,
  VISUAL_GUIDES,
} from '../data/studyContent';
import type { Student } from '../types';
import type { VibePreset } from './VibeBar';

interface LoginViewProps {
  onLogin: (student: Student, initialQuery?: string) => void;
  onDemoLogin: (avatarStyle: NonNullable<Student['avatarStyle']>, initialQuery?: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  vibe: VibePreset;
  onVibeChange: (next: VibePreset) => void;
}

const AVATAR_STYLES: Array<{
  id: NonNullable<Student['avatarStyle']>;
  label: string;
  classes: string;
}> = [
  { id: 'ocean', label: 'Ocean', classes: 'bg-gradient-to-br from-teal-400 via-cyan-500 to-sky-600' },
  { id: 'amber', label: 'Amber', classes: 'bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500' },
  { id: 'rose', label: 'Rose', classes: 'bg-gradient-to-br from-rose-400 via-pink-500 to-fuchsia-600' },
  { id: 'emerald', label: 'Emerald', classes: 'bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600' },
  { id: 'indigo', label: 'Indigo', classes: 'bg-gradient-to-br from-indigo-400 via-violet-500 to-purple-600' },
];

const VIBE_OPTIONS: Array<{ id: VibePreset; label: string; swatch: string }> = [
  { id: 'ocean', label: 'Ocean', swatch: 'bg-gradient-to-br from-teal-400 to-sky-500' },
  { id: 'matcha', label: 'Matcha', swatch: 'bg-gradient-to-br from-emerald-500 to-lime-400' },
  { id: 'sunset', label: 'Sunset', swatch: 'bg-gradient-to-br from-rose-500 to-amber-400' },
];

const STUDIO_PILLARS = [
  {
    num: '01',
    title: 'AI Study Support on call',
    body: 'Ask follow-ups, paste tricky homework, or click once for step-by-step guides, cheat sheets, and 7-day study plans.',
  },
  {
    num: '02',
    title: 'Real PDFs & instant notes',
    body: 'Drop any lecture handout and receive crisp explanations, matched citations, executive takeaways, and flip flashcards.',
  },
  {
    num: '03',
    title: 'Live Practice Arena',
    body: 'Sharpen intuition with adaptive multiple-choice drills, hints, streaks, and accuracy rings—zero uploads needed.',
  },
  {
    num: '04',
    title: 'Calm sensory craft',
    body: 'Switchable color moods, twilight mode, soft rain & breeze soundscapes, and a 25-minute focus timer.',
  },
];

export function LoginView({
  onLogin,
  onDemoLogin,
  theme,
  onToggleTheme,
  vibe,
  onVibeChange,
}: LoginViewProps) {
  const [authTab, setAuthTab] = useState<'personal' | 'quick'>('personal');
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [course, setCourse] = useState(COURSE_OPTIONS[0]);
  const [goal, setGoal] = useState(GOAL_OPTIONS[0]);
  const [avatarStyle, setAvatarStyle] = useState<NonNullable<Student['avatarStyle']>>('ocean');
  const [error, setError] = useState('');
  const [heroFlipped, setHeroFlipped] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeAvatarObj = AVATAR_STYLES.find((a) => a.id === avatarStyle) ?? AVATAR_STYLES[0];
  const typedInitials = name.trim()
    ? name
        .trim()
        .split(/\s+/)
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'AS';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !studentId.trim()) {
      setError('Please enter your full name and student ID to open your studio.');
      return;
    }
    setError('');
    onLogin({
      name: name.trim(),
      id: studentId.trim(),
      course,
      goal,
      avatarStyle,
    });
  };

  return (
    <div className="relative z-10 animate-enter">
      {/* SPECIAL PHOTOGRAPHIC FULL-HEIGHT LOGIN FACE */}
      <section id="overview" className="mx-auto max-w-[1400px] px-4 pt-5 pb-12 sm:px-6 lg:pt-7">
        {/* Top Ambient Vibe & Theme Controls */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="glass-card inline-flex items-center gap-1 rounded-2xl p-1">
            {VIBE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onVibeChange(opt.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                  vibe === opt.id
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${opt.swatch}`} aria-hidden="true" />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="glass-card inline-flex items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{theme === 'dark' ? 'Sunlit Light' : 'Twilight Dark'}</span>
          </button>
        </div>

        {/* Flagship Asymmetric Sanctuary Frame */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* LEFT: Edge-to-Edge Photographic Sanctuary Stage */}
          <div className="relative min-h-[540px] overflow-hidden rounded-[32px] bg-gradient-to-br from-teal-900 via-slate-800 to-amber-900 shadow-[var(--shadow-card)] lg:col-span-7 lg:min-h-[680px]">
            <img
              src={STUDIO_IMAGES.heroLogin}
              alt="Sunlit wooden conservatory library overlooking misty rolling hills at golden hour with an open linen notebook and matcha cup"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            {/* Measured cinematic contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/28 to-slate-950/20" />

            <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-10 text-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium tracking-wide text-white/90">
                  Interactive AI Study Sanctuary
                </span>
                <span className="font-mono text-[11px] text-white/80">
                  PDFs · Live Drills · AI Support
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="font-display max-w-xl text-[clamp(2.4rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-white">
                    Where calm focus meets{' '}
                    <em className="font-normal italic text-amber-200">effortless</em> mastery.
                  </h1>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                    Step inside a warm, thoughtfully crafted learning studio. Upload lecture PDFs,
                    practice in the Live Arena, or lean on your always-ready AI Study Tutor.
                  </p>
                </div>

                {/* Floating Glass Flashcard right over the conservatory photograph */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Flip preview study card"
                  onClick={() => setHeroFlipped((f) => !f)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setHeroFlipped((f) => !f);
                    }
                  }}
                  className="perspective-1000 max-w-md cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <div
                    className={`preserve-3d relative h-[106px] w-full transition-transform duration-500 ${
                      heroFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    <div className="backface-hidden absolute inset-0 flex items-center justify-between gap-4 rounded-2xl border border-white/25 bg-white/15 px-5 py-4 backdrop-blur-xl">
                      <div>
                        <p className="text-[11px] font-medium text-amber-200">
                          Try flipping this card
                        </p>
                        <p className="font-display mt-1 text-base font-medium leading-snug text-white">
                          How do Transformers connect distant words?
                        </p>
                      </div>
                      <RotateCw className="h-4 w-4 shrink-0 text-white/80" />
                    </div>
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-center rounded-2xl border border-white/25 bg-slate-950/75 px-5 py-4 backdrop-blur-xl">
                      <p className="text-[11px] font-medium text-teal-300">Answer</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/95 sm:text-sm">
                        Self-attention computes similarity across every token in parallel, letting context flow directly across the entire sequence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Special Bespoke Login Sanctuary */}
          <div className="flex flex-col lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-[32px] p-7 sm:p-9">
              <div>
                {/* Segmented Portal Mode Switcher */}
                <div
                  className="mb-7 grid grid-cols-2 gap-1 rounded-2xl bg-[var(--surface-subtle)] p-1"
                  role="tablist"
                  aria-label="Sign in mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'personal'}
                    onClick={() => setAuthTab('personal')}
                    className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                      authTab === 'personal'
                        ? 'bg-[var(--surface-solid)] text-[var(--ink-primary)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    Student Sign In
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'quick'}
                    onClick={() => setAuthTab('quick')}
                    className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                      authTab === 'quick'
                        ? 'bg-[var(--surface-solid)] text-[var(--ink-primary)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    Instant Demo
                  </button>
                </div>

                {/* Live Avatar Medallion & Greeting */}
                <div className="mb-6 flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold text-white shadow-lg ring-2 ring-white/50 dark:ring-white/15 transition-all duration-300 ${activeAvatarObj.classes}`}
                  >
                    {authTab === 'quick' ? 'AS' : typedInitials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                      {authTab === 'quick'
                        ? 'Hello, Aarav'
                        : name.trim()
                        ? `Welcome, ${name.trim().split(/\s+/)[0]}`
                        : 'Make it yours'}
                    </h2>
                    <p className="truncate text-xs text-[var(--ink-muted)]">
                      {authTab === 'quick'
                        ? 'B.Tech Computer Science · Exam Prep'
                        : `${course} · ${goal}`}
                    </p>
                  </div>
                </div>

                {/* Avatar Color Swatches */}
                <div className="mb-6 flex items-center justify-between gap-2 border-y border-[var(--hairline)] py-3.5">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Avatar tone</span>
                  <div className="flex items-center gap-2">
                    {AVATAR_STYLES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        aria-label={`Choose ${st.label} avatar color`}
                        onClick={() => setAvatarStyle(st.id)}
                        className={`h-7 w-7 rounded-full transition-transform ${st.classes} ${
                          avatarStyle === st.id
                            ? 'scale-110 ring-2 ring-[var(--ink-primary)] ring-offset-2 ring-offset-[var(--surface-solid)]'
                            : 'opacity-75 hover:scale-105 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {authTab === 'personal' ? (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="login-name"
                        className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        Full name
                      </label>
                      <input
                        id="login-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        autoComplete="name"
                        className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-solid)]/90 px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="login-id"
                        className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        Student ID or roll number
                      </label>
                      <input
                        id="login-id"
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="e.g. STU-2026-104"
                        className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-solid)]/90 px-4 py-2.5 font-mono text-sm text-[var(--ink-primary)] placeholder:font-sans placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="login-course"
                        className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        Course or stream
                      </label>
                      <select
                        id="login-course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-solid)]/90 px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                      >
                        {COURSE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <p className="mb-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
                        Focus goal
                      </p>
                      <div
                        role="radiogroup"
                        aria-label="Focus goal"
                        className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--surface-subtle)] p-1"
                      >
                        {GOAL_OPTIONS.map((g) => (
                          <button
                            key={g}
                            type="button"
                            role="radio"
                            aria-checked={goal === g}
                            onClick={() => setGoal(g)}
                            className={`whitespace-nowrap rounded-lg px-2 py-2 text-[11px] font-semibold transition-all sm:text-xs ${
                              goal === g
                                ? 'bg-[var(--surface-solid)] text-[var(--ink-primary)] shadow-xs'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-xl bg-[var(--rose-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--rose)]"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="accent-btn mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
                    >
                      <span>Enter My Sanctuary</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <div className="space-y-5">
                    <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-canvas)]">
                      <img
                        src={STUDIO_IMAGES.focusJournal}
                        alt="Clothbound study journals, brass pen, and speckled coffee cup on pale oak"
                        referrerPolicy="no-referrer"
                        className="h-36 w-full object-cover"
                      />
                      <div className="p-4">
                        <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                          Jump straight in with one click
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          Explores the full studio—Live Question Arena, PDF analyzer, flip cards,
                          AI Support Tutor, and ambient focus soundscapes—using the demo profile.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDemoLogin(avatarStyle)}
                      className="accent-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold"
                    >
                      <span>Launch Demo Studio</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Quiet trust line */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] pt-4 text-[11px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5 text-[var(--emerald)]" /> AI Study Support
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5 text-[var(--emerald)]" /> Free starter library
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5 text-[var(--emerald)]" /> Local archive
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL STUDY GALLERY — Rich Aesthetic Pics + Click-to-Study Guides */}
      <section id="method" className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">Curated Study Gallery</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Explore illustrated topics in one click
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            Pick any visual guide below to step straight into the Study Lab with explanations,
            flip flashcards, and a graded quiz ready to generate.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {VISUAL_GUIDES.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => onDemoLogin(avatarStyle, guide.query)}
              className="glass-card group flex flex-col overflow-hidden rounded-[26px] text-left hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-subtle)]">
                <img
                  src={guide.image}
                  alt={guide.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                    {guide.category} · {guide.readTime}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg font-semibold leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {guide.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <span>Open guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* AI SUPPORT & STUDIO CRAFT FEATURE BAND */}
      <section id="subjects" className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
        <div className="glass-card overflow-hidden rounded-[32px]">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative min-h-[300px] bg-[var(--surface-subtle)] lg:col-span-6">
              <img
                src={STUDIO_IMAGES.workspaceBanner}
                alt="Minimalist sunlit oak study desk with open journal, fountain pen, eucalyptus vase, and morning shadows"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12">
              <p className="text-xs font-semibold text-[var(--accent)]">Built-In AI Support</p>
              <h2 className="font-display mt-2 text-3xl font-semibold leading-tight tracking-tight text-[var(--ink-primary)]">
                Finish tough tasks easily with a calm, sharp tutor
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Whether you are stuck on a derivation, prepping a presentation, or organizing a
                finals week schedule, the slide-over AI Study Support drawer stays right beside
                your notes with one-click task helpers.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-6">
                {STUDIO_PILLARS.map((p) => (
                  <div key={p.num}>
                    <p className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                      {p.num}.
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{p.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onDemoLogin(avatarStyle)}
                  className="accent-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <MessageSquareHeart className="h-4 w-4" />
                  <span>Try AI Support Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Voices */}
      <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-[var(--hairline)] pb-5">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">Learner Stories</p>
            <h2 className="font-display mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              How students use the sanctuary every week
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STUDENT_STORIES.map((story) => (
            <figure
              key={story.name}
              className="glass-card flex flex-col justify-between rounded-[26px] p-6"
            >
              <blockquote className="font-display text-base leading-relaxed text-[var(--ink-primary)]">
                “{story.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-[var(--hairline)] pt-4">
                <p className="text-sm font-semibold text-[var(--ink-primary)]">{story.name}</p>
                <p className="text-xs text-[var(--ink-muted)]">{story.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="mx-auto max-w-[960px] px-4 py-12 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold text-[var(--accent)]">Good to Know</p>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="glass-card divide-y divide-[var(--hairline)] rounded-[28px] px-6 sm:px-8">
          {FAQ_ITEMS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                      open ? 'rotate-180 text-[var(--accent)]' : ''
                    }`}
                  />
                </button>
                {open && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <footer className="mt-8 border-t border-[var(--hairline)]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-[var(--ink-muted)]">
          <span className="font-display text-sm font-semibold text-[var(--ink-primary)]">
            EduBot Studio
          </span>
          <span>Calm focus · Visual learning guides · Built-in AI Study Support</span>
        </div>
      </footer>
    </div>
  );
}
