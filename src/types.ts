export type StudyMode = 'all' | 'answer' | 'summary' | 'quiz';

export type ArenaTopic = 'auto' | 'ai' | 'cs' | 'science' | 'math';

export type Difficulty = 'all' | 'Easy' | 'Medium' | 'Hard';

export type WorkspaceSection = 'arena' | 'lab' | 'progress';

export interface Student {
  name: string;
  id: string;
  course: string;
  goal: string;
  avatarStyle?: 'ocean' | 'amber' | 'rose' | 'emerald' | 'indigo';
}

export interface UploadedMaterial {
  name: string;
  kind: 'sample' | 'text' | 'pdf';
  pages: number;
  wordCount?: number;
  sizeBytes?: number;
  text?: string;
  pdfBase64?: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudySummary {
  overview: string;
  bullets: string[];
  flashcards: Flashcard[];
}

export interface StudyResult {
  id: string;
  topicTitle: string;
  answerParagraphs: string[];
  concepts: string[];
  citations: string[];
  summary: StudySummary;
  quiz: QuizQuestion[];
  mode: StudyMode;
  timestamp: string;
  createdAt: number;
  hadMaterial: boolean;
  materialName: string | null;
  quizScore: number | null;
  course: string;
}

export interface ArenaQuestion {
  category?: Exclude<ArenaTopic, 'auto'>;
  tag: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  deepTopic: string;
  source?: 'curated' | 'ai';
}

export interface SampleMaterialItem {
  key: 'ml' | 'bio' | 'quantum';
  label: string;
  subject: string;
  fileName: string;
  pages: number;
  defaultQuestion: string;
  text: string;
}

export interface SuggestedPrompt {
  label: string;
  subject: string;
  query: string;
}
