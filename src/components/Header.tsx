import type { Student, WorkspaceSection } from '../types';

interface HeaderProps {
  student: Student | null;
  activeSection: WorkspaceSection;
  onSelectSection: (section: WorkspaceSection) => void;
  onPrimaryAction: () => void;
}

export function Header({
  student,
  activeSection,
  onSelectSection,
  onPrimaryAction,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--surface-elevated)]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1340px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() =>
            student ? onSelectSection('arena') : window.scrollTo({ top: 0, behavior: 'smooth' })
          }
          className="font-display shrink-0 whitespace-nowrap rounded-sm text-xl font-semibold tracking-tight text-[var(--ink-primary)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          EduBot Studio
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        {student ? (
          <nav className="hidden items-center gap-7 md:flex" aria-label="Workspace navigation">
            {(
              [
                { id: 'arena', label: 'Live Arena' },
                { id: 'lab', label: 'Study Lab' },
                { id: 'progress', label: 'Progress' },
              ] as Array<{ id: WorkspaceSection; label: string }>
            ).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-sm py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        ) : (
          <nav className="hidden items-center gap-7 md:flex" aria-label="Page navigation">
            <a
              href="#overview"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            >
              Overview
            </a>
            <a
              href="#method"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            >
              Method
            </a>
            <a
              href="#subjects"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            >
              Subjects
            </a>
          </nav>
        )}

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onPrimaryAction}
          className="accent-btn shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-solid)]"
        >
          {student ? 'New Session' : 'Demo Sign In'}
        </button>
      </div>
    </header>
  );
}
