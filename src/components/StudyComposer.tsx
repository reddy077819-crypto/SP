import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  ArrowRight,
  FileText,
  RefreshCw,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { SAMPLE_MATERIALS, SUGGESTED_PROMPTS } from '../data/studyContent';
import type { SampleMaterialItem, StudyMode, UploadedMaterial } from '../types';

interface StudyComposerProps {
  question: string;
  onQuestionChange: (val: string) => void;
  material: UploadedMaterial | null;
  onMaterialChange: (mat: UploadedMaterial | null) => void;
  mode: StudyMode;
  onModeChange: (mode: StudyMode) => void;
  onGenerate: () => void;
  onPromptSelect: (query: string) => void;
  isGenerating: boolean;
  error: string;
  onReset: () => void;
}

const MODE_OPTIONS: Array<{ value: StudyMode; label: string }> = [
  { value: 'all', label: 'Full Pack' },
  { value: 'answer', label: 'Answer' },
  { value: 'summary', label: 'Summary' },
  { value: 'quiz', label: 'Quiz' },
];

export function StudyComposer({
  question,
  onQuestionChange,
  material,
  onMaterialChange,
  mode,
  onModeChange,
  onGenerate,
  onPromptSelect,
  isGenerating,
  error,
  onReset,
}: StudyComposerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState('');
  const [promptSeed, setPromptSeed] = useState(0);

  const visiblePrompts = Array.from({ length: 3 }, (_, idx) => {
    const pickIndex = (promptSeed * 3 + idx) % SUGGESTED_PROMPTS.length;
    return SUGGESTED_PROMPTS[pickIndex];
  });

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setFileError('');

    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    const maxBytes = 12 * 1024 * 1024; // 12 MB
    if (file.size > maxBytes) {
      setFileError('File exceeds the 12 MB limit. Please upload a smaller document.');
      return;
    }

    if (ext === 'txt' || ext === 'md') {
      const text = await file.text();
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      onMaterialChange({
        name: file.name,
        kind: 'text',
        pages: Math.max(1, Math.ceil(words / 350)),
        wordCount: words,
        sizeBytes: file.size,
        text,
      });
      return;
    }

    if (ext === 'pdf') {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        const base64 = result.includes(',') ? result.split(',')[1] : result;
        onMaterialChange({
          name: file.name,
          kind: 'pdf',
          pages: Math.max(1, Math.round(file.size / 45000)),
          sizeBytes: file.size,
          pdfBase64: base64,
        });
      };
      reader.onerror = () => {
        setFileError('Unable to read the selected PDF file.');
      };
      reader.readAsDataURL(file);
      return;
    }

    setFileError('Unsupported file format. Upload a .pdf, .txt, or .md file.');
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    void handleFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    void handleFile(e.dataTransfer.files?.[0]);
  };

  const loadSample = (sample: SampleMaterialItem) => {
    setFileError('');
    const wordCount = sample.text.trim().split(/\s+/).length;
    onMaterialChange({
      name: sample.fileName,
      kind: 'sample',
      pages: sample.pages,
      wordCount,
      text: sample.text,
    });
    onQuestionChange(sample.defaultQuestion);
  };

  return (
    <aside className="glass-card rounded-3xl p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--accent)]">Study Composer</p>
          <h2 className="font-display mt-1 text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Question &amp; Material
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setFileError('');
            onReset();
          }}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Dropzone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          isDragging
            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
            : 'border-[var(--hairline-strong)] bg-[var(--surface-canvas)] hover:border-[var(--accent)]/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.md"
          onChange={handleInputChange}
          className="hidden"
          aria-label="Upload study material"
        />
        <Upload className="mb-2 h-5 w-5 text-[var(--ink-muted)]" />
        <p className="text-sm font-medium text-[var(--ink-primary)]">
          Drop a PDF, TXT, or Markdown file
        </p>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          Optional · Click to browse (max 12 MB)
        </p>
      </div>

      {fileError && (
        <p role="alert" className="mt-2.5 text-xs font-medium text-[var(--rose)]">
          {fileError}
        </p>
      )}

      {/* Attached Material Readout */}
      {material && (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-[var(--emerald-soft)] px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileText className="h-4 w-4 shrink-0 text-[var(--emerald)]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                {material.name}
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[var(--emerald)]">
                {material.kind === 'pdf'
                  ? `PDF ready · ${((material.sizeBytes ?? 0) / 1024).toFixed(0)} KB`
                  : `${material.pages} ${material.pages === 1 ? 'page' : 'pages'} · ${(material.wordCount ?? 0).toLocaleString()} words`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onMaterialChange(null)}
            aria-label="Remove attached material"
            className="shrink-0 rounded-md p-1 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Sample Handouts with aesthetic thumbnails */}
      <div className="mt-5 border-t border-[var(--hairline)] pt-4">
        <p className="mb-2.5 text-xs font-medium text-[var(--ink-muted)]">
          Sample handouts
        </p>
        <div className="grid grid-cols-3 gap-2">
          {SAMPLE_MATERIALS.map((sample) => {
            const thumbSrc =
              sample.key === 'ml'
                ? '/src/assets/images/card_ai_neural_1797956119889.jpg'
                : sample.key === 'bio'
                ? '/src/assets/images/card_cell_biology_1797956119857.jpg'
                : '/src/assets/images/card_quantum_physics_1797956120690.jpg';
            const active = material?.name === sample.fileName;
            return (
              <button
                key={sample.key}
                type="button"
                onClick={() => loadSample(sample)}
                className={`group overflow-hidden rounded-xl border text-left transition-all ${
                  active
                    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40'
                    : 'border-[var(--hairline)] hover:border-[var(--accent)]/50'
                }`}
              >
                <div className="relative h-12 w-full overflow-hidden bg-[var(--surface-subtle)]">
                  <img
                    src={thumbSrc}
                    alt={sample.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="truncate bg-[var(--surface-solid)]/80 px-2 py-1.5 text-[11px] font-semibold text-[var(--ink-primary)]">
                  {sample.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prompt Input */}
      <div className="mt-5">
        <label
          htmlFor="study-question"
          className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
        >
          Your question or topic
        </label>
        <textarea
          id="study-question"
          rows={3}
          value={question}
          onChange={(e) => onQuestionChange(e.target.value)}
          placeholder="Ask anything — even without a document. E.g. Explain gradient descent or Bayes’ Theorem."
          className="w-full resize-none rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
        />
      </div>

      {/* Focus Mode Segmented Selector */}
      <div className="mt-4">
        <p className="mb-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
          Primary view
        </p>
        <div
          role="radiogroup"
          aria-label="Study output focus"
          className="grid grid-cols-4 gap-1 rounded-lg bg-[var(--surface-subtle)] p-1"
        >
          {MODE_OPTIONS.map((opt) => {
            const active = mode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onModeChange(opt.value)}
                className={`whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[var(--surface-elevated)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-[var(--rose-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--rose)]"
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={onGenerate}
        disabled={isGenerating}
        className="accent-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-solid)]"
      >
        <span>{isGenerating ? 'Synthesizing study pack…' : 'Generate Study Pack'}</span>
        {!isGenerating && <ArrowRight className="h-4 w-4" />}
      </button>

      {/* Suggested Prompts */}
      <div className="mt-6 border-t border-[var(--hairline)] pt-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-medium text-[var(--ink-muted)]">Suggested prompts</p>
          <button
            type="button"
            onClick={() => setPromptSeed((s) => s + 1)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Shuffle</span>
          </button>
        </div>
        <div className="divide-y divide-[var(--hairline)]">
          {visiblePrompts.map((prompt) => (
            <button
              key={prompt.label}
              type="button"
              disabled={isGenerating}
              onClick={() => onPromptSelect(prompt.query)}
              className="group flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-[var(--accent)] disabled:opacity-50"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {prompt.label}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">{prompt.subject}</p>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
