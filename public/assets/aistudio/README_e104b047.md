# EduBot AI — Smart Interactive Learning Assistant

An interactive, live web application implementing the full 5-stage Smart AI Learning pipeline:

1. **Student Login** — Personalized student sign-in (Name, Student ID, Course, Learning Goal) + 1-click Demo Login and persistent per-student progress tracking.
2. **Enter Question / Upload PDF** — Drag-and-drop PDF/TXT/MD upload with client-side text extraction (PDF.js + fallback parser), question input, and 3 built-in sample study PDFs.
3. **AI Processing** — Live animated 4-step pipeline progress (Ingestion & Chunking → Concept Indexing → Synthesis → Dashboard Rendering).
4. **Generate Answer / Summary / Quiz** — Built-in **Smart Local AI Engine** (works offline with zero setup) plus optional **Gemini 2.5 Flash API** key integration.
5. **Display Results to Student** — Interactive tabbed results featuring structured AI Answers with PDF citations, Executive Summaries + Flip Flashcards, auto-graded Multiple-Choice Quizzes, Read-Aloud speech, and `.txt` Study Report export.

## How to Run

### Option 1: Open Directly in Browser
Open `index.html` in Chrome, Edge, or any modern browser.

### Option 2: Run Local Dev Server
If Python is installed:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
