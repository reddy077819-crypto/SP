import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquareHeart } from 'lucide-react';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { Header } from './components/Header';
import { LiveArena } from './components/LiveArena';
import { LoginView } from './components/LoginView';
import { ProcessingStage } from './components/ProcessingStage';
import { ProgressView } from './components/ProgressView';
import { ResultsView } from './components/ResultsView';
import { StudioBanner } from './components/StudioBanner';
import { StudyComposer } from './components/StudyComposer';
import { VibeBar, type VibePreset } from './components/VibeBar';
import { CURATED_ARENA_QUESTIONS } from './data/studyContent';
import type {
  ArenaQuestion,
  ArenaTopic,
  Difficulty,
  Student,
  StudyMode,
  StudyResult,
  UploadedMaterial,
  WorkspaceSection,
} from './types';

function resolveCourseTopic(course: string): Exclude<ArenaTopic, 'auto'> | 'all' {
  const lower = course.toLowerCase();
  if (lower.includes('bio') || lower.includes('med')) return 'science';
  if (lower.includes('data')) return 'math';
  if (lower.includes('computer')) return 'ai';
  return 'all';
}

function shuffleOptions(q: ArenaQuestion): ArenaQuestion {
  const correctText = q.options[q.correctIndex];
  const shuffled = [...q.options].sort(() => Math.random() - 0.5);
  return {
    ...q,
    options: shuffled,
    correctIndex: Math.max(0, shuffled.indexOf(correctText)),
  };
}

function safeGetStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage access or quota errors
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = safeGetStorage('edubot_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [vibe, setVibe] = useState<VibePreset>(() => {
    const saved = safeGetStorage('edubot_vibe');
    return saved === 'matcha' || saved === 'sunset' ? saved : 'ocean';
  });

  const [student, setStudent] = useState<Student | null>(null);
  const [section, setSection] = useState<WorkspaceSection>('arena');
  const [tutorOpen, setTutorOpen] = useState(false);

  // Student persistence
  const [xp, setXp] = useState(0);
  const [history, setHistory] = useState<StudyResult[]>([]);

  // Composer state
  const [question, setQuestion] = useState('');
  const [material, setMaterial] = useState<UploadedMaterial | null>(null);
  const [mode, setMode] = useState<StudyMode>('all');
  const [composerError, setComposerError] = useState('');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [processPercent, setProcessPercent] = useState(0);
  const [activeResult, setActiveResult] = useState<StudyResult | null>(null);
  const [resultInitialTab, setResultInitialTab] = useState<'answer' | 'summary' | 'quiz'>('answer');

  // Arena state
  const [arenaTopic, setArenaTopic] = useState<ArenaTopic>('auto');
  const [arenaDifficulty, setArenaDifficulty] = useState<Difficulty>('all');
  const [arenaQuestion, setArenaQuestion] = useState<ArenaQuestion | null>(null);
  const [arenaLoading, setArenaLoading] = useState(false);
  const [arenaError, setArenaError] = useState('');
  const [arenaStreak, setArenaStreak] = useState(0);
  const [arenaCorrect, setArenaCorrect] = useState(0);
  const [arenaTotal, setArenaTotal] = useState(0);
  const seenCuratedRef = useRef<number[]>([]);
  const askedQuestionsRef = useRef<string[]>([]);

  // Apply Tailwind v4 class-based dark theme & vibe preset
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    safeSetStorage('edubot_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-vibe', vibe);
    safeSetStorage('edubot_vibe', vibe);
  }, [vibe]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const pickCuratedQuestion = useCallback(
    (topic: ArenaTopic, difficulty: Difficulty, currentStudent: Student | null): ArenaQuestion => {
      const effectiveTopic =
        topic === 'auto' && currentStudent ? resolveCourseTopic(currentStudent.course) : topic;

      let pool = CURATED_ARENA_QUESTIONS.map((q, idx) => ({ q, idx })).filter(({ q }) => {
        const topicOk = effectiveTopic === 'all' || q.category === effectiveTopic;
        const diffOk = difficulty === 'all' || q.difficulty === difficulty;
        return topicOk && diffOk;
      });

      if (pool.length === 0) {
        pool = CURATED_ARENA_QUESTIONS.map((q, idx) => ({ q, idx }));
      }

      const unseen = pool.filter(({ idx }) => !seenCuratedRef.current.includes(idx));
      const candidates = unseen.length ? unseen : pool;
      if (!unseen.length) seenCuratedRef.current = [];

      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      seenCuratedRef.current.push(picked.idx);
      const shuffled = shuffleOptions(picked.q);
      askedQuestionsRef.current.push(shuffled.question);
      return shuffled;
    },
    []
  );

  const fetchAiArenaQuestion = useCallback(
    async (topic: ArenaTopic, difficulty: Difficulty, currentStudent: Student | null) => {
      setArenaLoading(true);
      setArenaError('');
      try {
        const res = await fetch('/api/arena/question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic,
            difficulty,
            course: currentStudent?.course ?? 'Computer Science',
            previousQuestions: askedQuestionsRef.current.slice(-6),
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not generate a fresh practice question.');
        }
        const formatted: ArenaQuestion = {
          tag: String(data.tag || 'Concept Drill'),
          difficulty:
            data.difficulty === 'Easy' || data.difficulty === 'Hard' ? data.difficulty : 'Medium',
          question: String(data.question),
          options: Array.isArray(data.options) ? data.options.map(String).slice(0, 4) : [],
          correctIndex: Number(data.correctIndex) || 0,
          hint: String(data.hint || 'Break down the definitions carefully.'),
          explanation: String(data.explanation || ''),
          deepTopic: String(data.deepTopic || data.question),
          source: 'ai',
        };
        if (formatted.options.length !== 4) {
          throw new Error('Received an incomplete question format. Please try again.');
        }
        askedQuestionsRef.current.push(formatted.question);
        setArenaQuestion(formatted);
      } catch (err) {
        setArenaError(err instanceof Error ? err.message : 'Unable to generate a question.');
      } finally {
        setArenaLoading(false);
      }
    },
    []
  );

  const loadStudentData = (studentId: string) => {
    try {
      const savedHistory = localStorage.getItem(`edubot_history_${studentId}`);
      setHistory(savedHistory ? (JSON.parse(savedHistory) as StudyResult[]) : []);
      setXp(Number(localStorage.getItem(`edubot_xp_${studentId}`) || 0));
    } catch {
      setHistory([]);
      setXp(0);
    }
  };

  const persistHistory = (targetStudent: Student, nextHistory: StudyResult[]) => {
    try {
      localStorage.setItem(
        `edubot_history_${targetStudent.id}`,
        JSON.stringify(nextHistory.slice(0, 20))
      );
    } catch {
      // Ignore quota errors
    }
  };

  const awardXp = (amount: number) => {
    setXp((prev) => {
      const next = prev + amount;
      if (student) {
        try {
          localStorage.setItem(`edubot_xp_${student.id}`, String(next));
        } catch {
          // Ignore storage error
        }
      }
      return next;
    });
  };

  const handleLogin = (newStudent: Student, initialQuery?: string) => {
    setStudent(newStudent);
    loadStudentData(newStudent.id);
    setSection(initialQuery ? 'lab' : 'arena');
    setActiveResult(null);
    setArenaError('');
    setComposerError('');
    setArenaStreak(0);
    setArenaCorrect(0);
    setArenaTotal(0);
    seenCuratedRef.current = [];
    setArenaQuestion(pickCuratedQuestion('auto', 'all', newStudent));
    if (initialQuery) {
      window.setTimeout(() => {
        void runStudyGenerationForStudent(newStudent, initialQuery);
      }, 60);
    }
  };

  const handleDemoLogin = (
    avatarStyle: NonNullable<Student['avatarStyle']> = 'ocean',
    initialQuery?: string
  ) => {
    handleLogin(
      {
        name: 'Aarav Sharma',
        id: 'STU-2026-104',
        course: 'B.Tech Computer Science',
        goal: 'Exam Prep',
        avatarStyle,
      },
      initialQuery
    );
  };

  const handleLogout = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setStudent(null);
    setActiveResult(null);
    setMaterial(null);
    setQuestion('');
    setComposerError('');
    setArenaError('');
    setSection('arena');
  };

  const runStudyGenerationForStudent = async (
    targetStudent: Student,
    overrideQuestion?: string
  ) => {
    const effectiveQuestion = (overrideQuestion ?? question).trim();
    if (!effectiveQuestion && !material) {
      setComposerError('Enter a question, choose a prompt, or attach a document to continue.');
      return;
    }

    if (overrideQuestion !== undefined) {
      setQuestion(overrideQuestion);
    }

    setComposerError('');
    setIsGenerating(true);
    setSection('lab');
    setActiveResult(null);
    setProcessStep(0);
    setProcessPercent(18);

    const stepTimers = [
      window.setTimeout(() => {
        setProcessStep(1);
        setProcessPercent(44);
      }, 650),
      window.setTimeout(() => {
        setProcessStep(2);
        setProcessPercent(72);
      }, 1550),
      window.setTimeout(() => {
        setProcessStep(3);
        setProcessPercent(88);
      }, 2600),
    ];

    try {
      const res = await fetch('/api/study/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: effectiveQuestion,
          materialText: material?.text ?? '',
          materialName: material?.name ?? '',
          pdfBase64: material?.pdfBase64 ?? '',
          course: targetStudent.course,
          goal: targetStudent.goal,
          mode,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not synthesize your study pack.');
      }

      setProcessStep(4);
      setProcessPercent(100);

      const studyResult: StudyResult = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        topicTitle: String(data.topicTitle || effectiveQuestion || material?.name || 'Study Session'),
        answerParagraphs: Array.isArray(data.answerParagraphs)
          ? data.answerParagraphs.map(String)
          : [],
        concepts: Array.isArray(data.concepts) ? data.concepts.map(String) : [],
        citations: Array.isArray(data.citations) ? data.citations.map(String) : [],
        summary: {
          overview: String(data.summary?.overview || ''),
          bullets: Array.isArray(data.summary?.bullets) ? data.summary.bullets.map(String) : [],
          flashcards: Array.isArray(data.summary?.flashcards)
            ? data.summary.flashcards.map((fc: { front?: string; back?: string }) => ({
                front: String(fc.front || ''),
                back: String(fc.back || ''),
              }))
            : [],
        },
        quiz: Array.isArray(data.quiz)
          ? data.quiz.map(
              (qz: {
                question?: string;
                options?: string[];
                correctIndex?: number;
                explanation?: string;
              }) => ({
                question: String(qz.question || ''),
                options: Array.isArray(qz.options) ? qz.options.map(String).slice(0, 4) : [],
                correctIndex: Number(qz.correctIndex) || 0,
                explanation: String(qz.explanation || ''),
              })
            )
          : [],
        mode,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        createdAt: Date.now(),
        hadMaterial: Boolean(material),
        materialName: material ? material.name : null,
        quizScore: null,
        course: targetStudent.course,
      };

      const targetTab =
        mode === 'summary' ? 'summary' : mode === 'quiz' ? 'quiz' : 'answer';
      setResultInitialTab(targetTab);
      setActiveResult(studyResult);
      setHistory((prev) => {
        const updated = [studyResult, ...prev].slice(0, 20);
        persistHistory(targetStudent, updated);
        return updated;
      });
      setXp((prev) => {
        const next = prev + 50;
        try {
          localStorage.setItem(`edubot_xp_${targetStudent.id}`, String(next));
        } catch {
          // Ignore storage error
        }
        return next;
      });
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Unable to generate study guide.');
      setSection('arena');
    } finally {
      stepTimers.forEach((id) => window.clearTimeout(id));
      setIsGenerating(false);
    }
  };

  const runStudyGeneration = async (overrideQuestion?: string) => {
    if (!student) return;
    await runStudyGenerationForStudent(student, overrideQuestion);
  };

  const handleQuizGraded = (resultId: string, pctScore: number, correctCount: number) => {
    awardXp(correctCount * 15 + 10);
    setHistory((prev) => {
      const updated = prev.map((item) =>
        item.id === resultId ? { ...item, quizScore: pctScore } : item
      );
      if (student) persistHistory(student, updated);
      return updated;
    });
  };

  const handleArenaAnswer = (isCorrect: boolean) => {
    setArenaTotal((t) => t + 1);
    if (isCorrect) {
      setArenaCorrect((c) => c + 1);
      setArenaStreak((s) => s + 1);
      awardXp(25);
    } else {
      setArenaStreak(0);
    }
  };

  const handleArenaTopicChange = (nextTopic: ArenaTopic) => {
    setArenaTopic(nextTopic);
    setArenaError('');
    setArenaQuestion(pickCuratedQuestion(nextTopic, arenaDifficulty, student));
  };

  const handleArenaDifficultyChange = (nextDifficulty: Difficulty) => {
    setArenaDifficulty(nextDifficulty);
    setArenaError('');
    setArenaQuestion(pickCuratedQuestion(arenaTopic, nextDifficulty, student));
  };

  const handleArenaNext = (useAi: boolean) => {
    if (useAi) {
      void fetchAiArenaQuestion(arenaTopic, arenaDifficulty, student);
    } else {
      setArenaError('');
      setArenaQuestion(pickCuratedQuestion(arenaTopic, arenaDifficulty, student));
    }
  };

  const handleResetComposer = () => {
    setQuestion('');
    setMaterial(null);
    setMode('all');
    setComposerError('');
  };

  const handlePrimaryHeaderAction = () => {
    if (!student) {
      handleDemoLogin();
      return;
    }
    handleResetComposer();
    setActiveResult(null);
    setSection('lab');
  };

  const handleOpenSavedResult = (item: StudyResult) => {
    setActiveResult(item);
    setResultInitialTab(
      item.mode === 'summary' ? 'summary' : item.mode === 'quiz' ? 'quiz' : 'answer'
    );
    setSection('lab');
  };

  return (
    <div className="relative min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      {/* Painterly 4-layer drifting ambient light wash */}
      <div className="aurora-backdrop" aria-hidden="true">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
        <div className="aurora-blob aurora-4" />
      </div>

      <Header
        student={student}
        activeSection={section}
        onSelectSection={(next) => {
          setSection(next);
        }}
        onPrimaryAction={handlePrimaryHeaderAction}
      />

      {!student ? (
        <LoginView
          onLogin={handleLogin}
          onDemoLogin={handleDemoLogin}
          theme={theme}
          onToggleTheme={toggleTheme}
          vibe={vibe}
          onVibeChange={setVibe}
        />
      ) : (
        <main className="relative z-10 mx-auto max-w-[1360px] px-6 py-8 pb-16">
          {/* Rich Personalized Post-Login Hero Banner & Bento Launch Tiles */}
          <StudioBanner
            student={student}
            theme={theme}
            xp={xp}
            streak={arenaStreak}
            arenaCorrect={arenaCorrect}
            arenaTotal={arenaTotal}
            sessionCount={history.length}
            activeSection={section}
            onSelectSection={setSection}
            onOpenTutor={() => setTutorOpen(true)}
            onToggleTheme={toggleTheme}
            onLogout={handleLogout}
          />

          {/* Interactive Vibe, Ambient Sound & Focus Timer */}
          <VibeBar vibe={vibe} onVibeChange={setVibe} />

          {/* Mobile section tabs */}
          <div className="mb-6 grid grid-cols-3 gap-1 rounded-lg bg-[var(--surface-subtle)] p-1 md:hidden">
            {(
              [
                { id: 'arena', label: 'Arena' },
                { id: 'lab', label: 'Study Lab' },
                { id: 'progress', label: 'Progress' },
              ] as Array<{ id: WorkspaceSection; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`rounded-md py-2 text-xs font-semibold transition-all ${
                  section === tab.id
                    ? 'bg-[var(--surface-elevated)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Two-Zone Studio Grid */}
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <StudyComposer
                question={question}
                onQuestionChange={setQuestion}
                material={material}
                onMaterialChange={setMaterial}
                mode={mode}
                onModeChange={setMode}
                onGenerate={() => void runStudyGeneration()}
                onPromptSelect={(query) => void runStudyGeneration(query)}
                isGenerating={isGenerating}
                error={composerError}
                onReset={handleResetComposer}
              />
            </div>

            <div className="lg:col-span-8">
              {section === 'progress' ? (
                <ProgressView
                  student={student}
                  xp={xp}
                  history={history}
                  arenaCorrect={arenaCorrect}
                  arenaTotal={arenaTotal}
                  onOpenResult={handleOpenSavedResult}
                  onStartNew={() => {
                    setActiveResult(null);
                    setSection('lab');
                  }}
                />
              ) : isGenerating ? (
                <ProcessingStage
                  activeStep={processStep}
                  percent={processPercent}
                  materialName={material?.name ?? null}
                />
              ) : section === 'lab' && activeResult ? (
                <ResultsView
                  result={activeResult}
                  student={student}
                  initialTab={resultInitialTab}
                  onBackToArena={() => setSection('arena')}
                  onQuizGraded={handleQuizGraded}
                />
              ) : section === 'lab' ? (
                <div className="glass-card animate-enter rounded-3xl p-8 text-center sm:p-12">
                  <p className="text-xs font-semibold text-[var(--accent)]">Study Lab</p>
                  <h2 className="font-display mx-auto mt-2 max-w-md text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                    Ready for a calm session
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Type a question on the left, drop a PDF handout, or select one of the suggested
                    topics to synthesize explanations, flip flashcards, and a graded quiz.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => void runStudyGeneration('How does Self-Attention work in Transformer AI models?')}
                      className="accent-btn rounded-xl px-5 py-2.5 text-sm font-semibold"
                    >
                      Try Transformers Example
                    </button>
                    <button
                      type="button"
                      onClick={() => setSection('arena')}
                      className="rounded-xl border border-[var(--hairline-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-subtle)]"
                    >
                      Practice in Live Arena
                    </button>
                  </div>
                </div>
              ) : (
                <LiveArena
                  question={arenaQuestion}
                  topic={arenaTopic}
                  difficulty={arenaDifficulty}
                  streak={arenaStreak}
                  correctCount={arenaCorrect}
                  totalCount={arenaTotal}
                  isLoading={arenaLoading}
                  error={arenaError}
                  onTopicChange={handleArenaTopicChange}
                  onDifficultyChange={handleArenaDifficultyChange}
                  onAnswer={handleArenaAnswer}
                  onNextQuestion={handleArenaNext}
                  onExplainTopic={(topicQuery) => void runStudyGeneration(topicQuery)}
                />
              )}
            </div>
          </div>

          {/* Floating AI Support Trigger */}
          <button
            type="button"
            onClick={() => setTutorOpen(true)}
            className="accent-btn fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <MessageSquareHeart className="h-4 w-4" />
            <span>AI Support</span>
          </button>

          <AiTutorDrawer
            isOpen={tutorOpen}
            onClose={() => setTutorOpen(false)}
            student={student}
            activeTopic={activeResult?.topicTitle ?? ''}
            activeSummary={activeResult?.summary.overview ?? ''}
          />
        </main>
      )}
    </div>
  );
}
