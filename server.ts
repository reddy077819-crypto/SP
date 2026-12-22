import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please verify your API key in Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getHttpStatusFromError(err: unknown): number {
  const anyErr = err as { status?: number; code?: number; message?: string };
  if (typeof anyErr?.status === 'number' && anyErr.status >= 400 && anyErr.status < 600) {
    return anyErr.status;
  }
  const msg = String(anyErr?.message || '');
  if (/API_KEY_INVALID|invalid api key/i.test(msg)) return 400;
  if (/PERMISSION_DENIED/i.test(msg)) return 403;
  if (/RESOURCE_EXHAUSTED|quota|429/i.test(msg)) return 429;
  if (/NOT_FOUND/i.test(msg)) return 404;
  return 500;
}

const studyResponseSchema = {
  type: 'object',
  properties: {
    topicTitle: {
      type: 'string',
      description: 'Concise, clear editorial title for the study topic (3-8 words).',
    },
    answerParagraphs: {
      type: 'array',
      items: { type: 'string' },
      description: '3 to 4 crisp, insightful paragraphs explaining the concept with clarity and concrete examples.',
    },
    concepts: {
      type: 'array',
      items: { type: 'string' },
      description: '5 to 7 core domain concepts or terminology terms.',
    },
    citations: {
      type: 'array',
      items: { type: 'string' },
      description: 'Up to 3 short verbatim excerpts from uploaded material if provided; empty array if no document was supplied.',
    },
    summary: {
      type: 'object',
      properties: {
        overview: {
          type: 'string',
          description: '2 to 3 sentence high-signal executive summary.',
        },
        bullets: {
          type: 'array',
          items: { type: 'string' },
          description: '4 to 5 sharp bullet takeaways suitable for exam revision.',
        },
        flashcards: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              front: { type: 'string', description: 'Concise question or term prompt.' },
              back: { type: 'string', description: 'Clear, memorable answer (1-2 sentences).' },
            },
            required: ['front', 'back'],
          },
          description: '4 interactive study flashcards.',
        },
      },
      required: ['overview', 'bullets', 'flashcards'],
    },
    quiz: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string', description: 'Clear multiple-choice question testing comprehension.' },
          options: {
            type: 'array',
            items: { type: 'string' },
            description: 'Exactly 4 distinct, plausible answer choices.',
          },
          correctIndex: {
            type: 'integer',
            description: 'Zero-based index (0, 1, 2, or 3) of the correct option.',
          },
          explanation: {
            type: 'string',
            description: 'Concise explanation clarifying why the correct option is right.',
          },
        },
        required: ['question', 'options', 'correctIndex', 'explanation'],
      },
      description: '4 multiple-choice questions.',
    },
  },
  required: ['topicTitle', 'answerParagraphs', 'concepts', 'citations', 'summary', 'quiz'],
};

const arenaQuestionSchema = {
  type: 'object',
  properties: {
    tag: { type: 'string', description: 'Specific subtopic label (2-3 words).' },
    difficulty: { type: 'string', description: 'Easy, Medium, or Hard.' },
    question: { type: 'string', description: 'Sharp, unambiguous multiple-choice question.' },
    options: {
      type: 'array',
      items: { type: 'string' },
      description: 'Exactly 4 distinct answer choices.',
    },
    correctIndex: {
      type: 'integer',
      description: 'Zero-based index (0 to 3) of the correct answer.',
    },
    hint: { type: 'string', description: 'Helpful nudge that guides reasoning without spoiling the answer.' },
    explanation: { type: 'string', description: 'Clear 1-2 sentence explanation of the correct answer.' },
    deepTopic: { type: 'string', description: 'Concise topic query to explore in the Study Lab.' },
  },
  required: ['tag', 'difficulty', 'question', 'options', 'correctIndex', 'hint', 'explanation', 'deepTopic'],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '20mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/study/generate', async (req, res) => {
    try {
      const {
        question = '',
        materialText = '',
        materialName = '',
        pdfBase64 = '',
        course = 'General Studies',
        goal = 'Concept Mastery',
        mode = 'all',
      } = req.body ?? {};

      const cleanQuestion = String(question).trim();
      const cleanText = String(materialText).trim().slice(0, 20000);
      const cleanPdf = String(pdfBase64).trim();
      const cleanName = String(materialName).trim();

      if (!cleanQuestion && !cleanText && !cleanPdf) {
        res.status(400).json({ error: 'Please enter a question or attach study material.' });
        return;
      }

      const ai = getAiClient();

      const instruction = `You are an expert university tutor creating structured study guides for a ${course} student whose primary goal is ${goal}. Write with academic clarity, precision, and warmth. Avoid generic filler phrases. Generate a complete study pack (title, answer paragraphs, core concepts, verbatim citations when a source document is provided, executive summary with bullet takeaways and 4 flip flashcards, and 4 graded multiple-choice questions). Emphasize the requested focus mode: ${mode}.`;

      const textPrompt = [
        cleanQuestion
          ? `Student Question: ${cleanQuestion}`
          : 'Student Request: Synthesize a comprehensive study guide, flashcards, and comprehension quiz from the attached material.',
        cleanName ? `Attached Material Name: ${cleanName}` : 'No document attached.',
        cleanText ? `Source Text:\n"""\n${cleanText}\n"""` : '',
        'Return strictly valid JSON adhering to the provided schema.',
      ]
        .filter(Boolean)
        .join('\n\n');

      const inputContent = cleanPdf
        ? [
            {
              type: 'document' as const,
              mime_type: 'application/pdf',
              data: cleanPdf,
            },
            {
              type: 'text' as const,
              text: textPrompt,
            },
          ]
        : textPrompt;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: instruction,
        input: inputContent,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: studyResponseSchema,
        },
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({ error: 'The model returned an empty response. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawOutput);
      res.json({
        ...parsed,
        citations: Array.isArray(parsed.citations) && (cleanText || cleanPdf) ? parsed.citations : [],
      });
    } catch (err) {
      const status = getHttpStatusFromError(err);
      const message = err instanceof Error ? err.message : 'Unable to generate study materials.';
      console.error('[/api/study/generate] error:', message);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/arena/question', async (req, res) => {
    try {
      const {
        topic = 'auto',
        difficulty = 'all',
        course = 'Computer Science',
        previousQuestions = [],
      } = req.body ?? {};

      const ai = getAiClient();

      const topicLabelMap: Record<string, string> = {
        auto: course,
        all: 'Science, Mathematics, Computer Science, and AI',
        ai: 'Artificial Intelligence, Machine Learning, and Deep Learning',
        cs: 'Computer Science, Algorithms, Data Structures, and Systems',
        science: 'Cell Biology, Genetics, Chemistry, and Quantum Physics',
        math: 'Calculus, Linear Algebra, Probability, and Logic',
      };

      const resolvedTopic = topicLabelMap[String(topic)] || String(topic);
      const resolvedDiff =
        difficulty === 'all'
          ? ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)]
          : String(difficulty);

      const avoidList = Array.isArray(previousQuestions)
        ? previousQuestions.slice(-8).map((q) => `- ${String(q)}`).join('\n')
        : '';

      const prompt = [
        `Create one fresh, insightful multiple-choice practice question on: ${resolvedTopic}.`,
        `Target difficulty: ${resolvedDiff}.`,
        `Make sure all four options are plausible and distinct, with exactly one unmistakably correct answer.`,
        avoidList ? `Avoid repeating these recently asked questions:\n${avoidList}` : '',
        'Return strictly valid JSON adhering to the schema.',
      ]
        .filter(Boolean)
        .join('\n\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are a university exam author designing engaging, conceptually rich multiple-choice questions that test true understanding rather than trivia.',
        input: prompt,
        generation_config: { thinking_level: 'minimal' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: arenaQuestionSchema,
        },
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({ error: 'Unable to generate a practice question right now.' });
        return;
      }

      const parsed = JSON.parse(rawOutput);
      res.json(parsed);
    } catch (err) {
      const status = getHttpStatusFromError(err);
      const message = err instanceof Error ? err.message : 'Unable to generate a practice question.';
      console.error('[/api/arena/question] error:', message);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/tutor/chat', async (req, res) => {
    try {
      const {
        messages = [],
        course = 'General Studies',
        goal = 'Concept Mastery',
        activeTopic = '',
        activeSummary = '',
      } = req.body ?? {};

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: 'Please enter a message for your AI Study Tutor.' });
        return;
      }

      const ai = getAiClient();

      const contextLines = [
        `Student Course: ${String(course)}`,
        `Focus Goal: ${String(goal)}`,
        activeTopic ? `Currently open study topic: ${String(activeTopic)}` : '',
        activeSummary ? `Topic overview: ${String(activeSummary).slice(0, 600)}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const systemInstruction = `You are EduBot, an exceptionally clear, warm, encouraging AI study tutor and task assistant.
Help the student accomplish any learning task effortlessly: explaining concepts simply, breaking down problems step by step, building revision cheat sheets, drafting study schedules, or checking their reasoning.
Respond in clean, crisp, readable paragraphs and concise bullet lists where helpful. Avoid robotic filler.
${contextLines}`;

      const recent = messages.slice(-12).map((m: { role?: string; text?: string }) => ({
        role: m.role === 'assistant' ? 'Tutor' : 'Student',
        text: String(m.text ?? '').trim().slice(0, 4000),
      }));

      const conversationText = recent
        .map((m) => `${m.role}: ${m.text}`)
        .join('\n\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: systemInstruction,
        input: `${conversationText}\n\nTutor:`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'The tutor returned an empty reply. Please try again.' });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const status = getHttpStatusFromError(err);
      const message = err instanceof Error ? err.message : 'Unable to reach AI Study Tutor.';
      console.error('[/api/tutor/chat] error:', message);
      res.status(status).json({ error: message });
    }
  });

  const http = await import('node:http');
  const httpServer = http.createServer(app);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: { server: httpServer },
        allowedHosts: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        ws: hmrDisabled ? false : { server: httpServer },
        watch: hmrDisabled ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`EduBot Studio server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start EduBot Studio server:', err);
  process.exit(1);
});
