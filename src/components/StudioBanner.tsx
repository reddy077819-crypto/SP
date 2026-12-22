import {
  ArrowRight,
  BookOpen,
  Compass,
  FolderArchive,
  LogOut,
  MessageSquareHeart,
  Moon,
  Sun,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studyContent';
import type { Student, WorkspaceSection } from '../types';

interface StudioBannerProps {
  student: Student;
  theme: 'light' | 'dark';
  xp: number;
  streak: number;
  arenaCorrect: number;
  arenaTotal: number;
  sessionCount: number;
  activeSection: WorkspaceSection;
  onSelectSection: (section: WorkspaceSection) => void;
  onOpenTutor: () => void;
  onToggleTheme: () => void;
  onLogout: () => void;
}

const AVATAR_GRADIENTS: Record<NonNullable<Student['avatarStyle']>, string> = {
  ocean: 'bg-gradient-to-br from-teal-300 via-cyan-400 to-sky-500',
  amber: 'bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500',
  rose: 'bg-gradient-to-br from-rose-300 via-pink-400 to-fuchsia-500',
  emerald: 'bg-gradient-to-br from-emerald-300 via-green-400 to-teal-500',
  indigo: 'bg-gradient-to-br from-indigo-300 via-violet-400 to-purple-500',
};

const QUOTES = [
  'Small, calm sessions compound into effortless mastery.',
  'Curiosity makes even the hardest chapter feel lighter.',
  'Every question answered today is confidence earned tomorrow.',
];

export function StudioBanner({
  student,
  theme,
  xp,
  streak,
  arenaCorrect,
  arenaTotal,
  sessionCount,
  activeSection,
  onSelectSection,
  onOpenTutor,
  onToggleTheme,
  onLogout,
}: StudioBannerProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = student.name.trim().split(/\s+/)[0];
  const initials = student.name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const quote = QUOTES[new Date().getDate() % QUOTES.length];
  const level = Math.floor(xp / 250) + 1;
  const accuracy = arenaTotal > 0 ? Math.round((arenaCorrect / arenaTotal) * 100) : null;
  const avatarGradient = AVATAR_GRADIENTS[student.avatarStyle ?? 'ocean'];

  const tiles: Array<{
    id: WorkspaceSection;
    title: string;
    subtitle: string;
    icon: typeof Compass;
    meta: string;
    thumb: string;
    thumbAlt: string;
  }> = [
    {
      id: 'arena',
      title: 'Live Question Arena',
      subtitle: 'Practice fresh conceptual drills, zero PDF required.',
      icon: Compass,
      meta: arenaTotal > 0 ? `${arenaCorrect}/${arenaTotal} right` : 'Start drilling',
      thumb: STUDIO_IMAGES.quantumPhysics,
      thumbAlt: 'Balanced glass spheres inside brass orbital rings',
    },
    {
      id: 'lab',
      title: 'Study Lab & PDFs',
      subtitle: 'Synthesize guides, 3D flashcards & graded quizzes.',
      icon: BookOpen,
      meta: 'Upload or ask',
      thumb: STUDIO_IMAGES.aiNeural,
      thumbAlt: 'Optical glass prism refracting soft teal and amber light',
    },
    {
      id: 'progress',
      title: 'Progress & Archive',
      subtitle: 'Weekly study rhythm, mastery gauges & saved notes.',
      icon: FolderArchive,
      meta: `${sessionCount} saved`,
      thumb: STUDIO_IMAGES.focusJournal,
      thumbAlt: 'Linen clothbound study notebooks on pale oak desk',
    },
  ];

  return (
    <div className="mb-7 space-y-5">
      {/* Photographic Hero Command Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-slate-900 text-white shadow-[0_26px_60px_-20px_rgba(12,48,66,0.45)]">
        <img
          src={STUDIO_IMAGES.workspaceBanner}
          alt="Sunlit modern oak study desk with open journal, ceramic mug, and eucalyptus branch"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/68 to-slate-950/35" />

        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-9">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-15 w-15 shrink-0 items-center justify-center rounded-2xl text-lg font-semibold text-white shadow-lg ring-2 ring-white/30 ${avatarGradient}`}
              >
                {initials}
              </div>
              <div>
                <p className="text-xs font-medium text-white/80">
                  {student.course} · {student.goal}
                </p>
                <h1 className="font-display mt-0.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {greeting}, {firstName}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenTutor}
                className="accent-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <MessageSquareHeart className="h-3.5 w-3.5" />
                <span>AI Support</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
                aria-label="Toggle color theme"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          </div>

          <p className="font-display max-w-xl text-base italic text-amber-100/95 sm:text-lg">
            “{quote}”
          </p>

          {/* Integrated 4-stat ribbon */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-5 sm:grid-cols-4 sm:gap-6">
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-white">
                Lv.{level} · {xp}
              </p>
              <p className="text-xs text-white/75">Experience XP</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-white">
                {streak}
              </p>
              <p className="text-xs text-white/75">Current Streak</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-white">
                {accuracy !== null ? `${accuracy}%` : '—'}
              </p>
              <p className="text-xs text-white/75">Arena Accuracy</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold tabular-nums text-white">
                {sessionCount}
              </p>
              <p className="text-xs text-white/75">Study Sessions</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Photographic Quick-Launch Studio Tiles */}
      <div className="grid gap-4 md:grid-cols-3">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          const isActive = activeSection === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => onSelectSection(tile.id)}
              className={`glass-card group flex items-center gap-4 overflow-hidden rounded-2xl p-3.5 text-left hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] ${
                isActive ? 'ring-1 ring-[var(--accent)]/60' : ''
              }`}
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--surface-subtle)]">
                <img
                  src={tile.thumb}
                  alt={tile.thumbAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--ink-muted)]">
                    {tile.meta}
                  </span>
                </div>
                <h2 className="font-display mt-1 truncate text-base font-semibold text-[var(--ink-primary)]">
                  {tile.title}
                </h2>
                <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[var(--ink-secondary)]">
                  {tile.subtitle}
                </p>
              </div>
              <ArrowRight className="mr-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
