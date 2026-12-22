/* ==========================================================================
   EduBot AI — Smart Interactive Learning & Live Question Studio
   Pipeline:
   1. Student Login
   2. Enter Question / Upload PDF / AI Live Questions (No PDF Needed)
   3. AI Processing
   4. Generate Answer / Summary / Quiz
   5. Display Results to Student
   ========================================================================== */

(() => {
  'use strict';

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  // ---------- Sample Study PDFs ----------
  const SAMPLE_MATERIALS = {
    ml: {
      fileName: 'Machine_Learning_Fundamentals.pdf',
      pages: 4,
      defaultQuestion: 'How does gradient descent optimize neural networks and prevent overfitting?',
      text: `Machine learning is a branch of artificial intelligence that enables systems to learn patterns from data without being explicitly programmed. Supervised learning trains models using labeled datasets where each input is paired with a known target output. Unsupervised learning discovers hidden structures, such as clusters or latent dimensions, in unlabeled data.

A neural network consists of interconnected layers of artificial neurons: an input layer, one or more hidden layers, and an output layer. Each connection has an adjustable weight, and each neuron applies a non-linear activation function such as ReLU, Sigmoid, or Tanh. Without non-linear activation functions, a deep network collapses into a simple linear transformation.

Backpropagation is the core algorithm used to train neural networks by computing the gradient of the loss function with respect to each weight using the chain rule of calculus. Gradient descent iteratively updates parameters in the opposite direction of the gradient to minimize prediction error. The learning rate controls the step size of each update; too large a rate causes divergence, while too small a rate slows convergence.

Overfitting occurs when a model memorizes noise in the training set rather than learning generalizable patterns, leading to high training accuracy but poor validation performance. Common regularization techniques include L1/L2 weight decay, Dropout (which randomly disables neurons during training), early stopping, and data augmentation. Cross-validation splits data into multiple folds to reliably estimate generalization performance.`
    },
    bio: {
      fileName: 'Cell_Biology_and_Metabolism.pdf',
      pages: 3,
      defaultQuestion: 'What is the role of mitochondria and ATP in cellular respiration?',
      text: `The cell is the basic structural and functional unit of all living organisms. Prokaryotic cells, such as bacteria, lack a membrane-bound nucleus, whereas eukaryotic cells contain a defined nucleus and specialized membrane-bound organelles.

The plasma membrane is a selectively permeable phospholipid bilayer embedded with proteins that regulate transport of ions, nutrients, and signaling molecules. Passive transport moves substances down their concentration gradient without energy, while active transport requires cellular energy to move molecules against their gradient.

Mitochondria are known as the powerhouses of eukaryotic cells because they generate most of the cell's supply of adenosine triphosphate (ATP) through aerobic respiration. Cellular respiration consists of three main stages: glycolysis in the cytoplasm, the citric acid cycle (Krebs cycle) in the mitochondrial matrix, and oxidative phosphorylation along the inner mitochondrial membrane.

During oxidative phosphorylation, the electron transport chain creates a proton gradient across the inner membrane, driving ATP synthase to convert ADP into ATP. Oxygen serves as the final electron acceptor, combining with protons to form water. In plant cells, chloroplasts perform photosynthesis, capturing light energy in chlorophyll to convert carbon dioxide and water into glucose and oxygen.`
    },
    quantum: {
      fileName: 'Intro_to_Quantum_Computing.pdf',
      pages: 3,
      defaultQuestion: 'How do superposition and entanglement make qubits different from classical bits?',
      text: `Classical computers store information in binary bits that exist strictly in one of two states: 0 or 1. Quantum computers use quantum bits, or qubits, which leverage principles of quantum mechanics to process information in fundamentally different ways.

Superposition allows a qubit to exist in a linear combination of both 0 and 1 states simultaneously until it is measured. Mathematically, a qubit state is represented as a unit vector in a two-dimensional complex vector space. Upon measurement, the superposition collapses probabilistically to either 0 or 1 according to the squared magnitudes of its probability amplitudes.

Quantum entanglement links two or more qubits so tightly that the state of one qubit instantaneously correlates with the state of another, regardless of physical distance. Entangled states cannot be factored into independent single-qubit states and enable quantum algorithms to explore correlated solution spaces efficiently.

Quantum gates, such as the Hadamard gate (which creates superposition) and the CNOT gate (which creates entanglement), manipulate qubit states via reversible unitary transformations. Because qubits are sensitive to environmental noise—a phenomenon called decoherence—quantum error correction encodes logical qubits across multiple physical qubits to preserve computational fidelity.`
    }
  };

  // ---------- AI Live Question Bank (Works Without Any PDF!) ----------
  const LIVE_QUESTION_BANK = [
    // AI & ML
    {
      category: 'ai',
      tag: 'Neural Networks',
      difficulty: 'Easy',
      question: 'Why are non-linear activation functions (like ReLU) essential in deep neural networks?',
      options: [
        'Without them, stacked layers collapse into a single linear transformation',
        'They eliminate the need for training data or labels',
        'They permanently lock weights so backpropagation cannot modify them',
        'They reduce dataset file sizes on disk'
      ],
      correctIndex: 0,
      hint: 'Think about what happens when you multiply two linear matrices together repeatedly.',
      explanation: 'A composition of linear functions is always linear. ReLU or Sigmoid introduces non-linearity so networks can approximate complex curves and boundaries.',
      deepTopic: 'Neural network activation functions (ReLU, Sigmoid, Tanh) and non-linearity'
    },
    {
      category: 'ai',
      tag: 'Transformers & LLMs',
      difficulty: 'Medium',
      question: 'What is the primary purpose of the Self-Attention mechanism in a Transformer model?',
      options: [
        'To let each token weigh the relevance of every other token in the sequence',
        'To compress images into JPEG format before tokenization',
        'To replace gradient descent with manual rule-based branching',
        'To sort vocabulary words alphabetically'
      ],
      correctIndex: 0,
      hint: 'Consider how a word like "it" resolves what noun it refers to earlier in a paragraph.',
      explanation: 'Self-attention computes Query-Key-Value similarity scores so every token dynamically attends to relevant context across the entire sequence in parallel.',
      deepTopic: 'How Self-Attention works in Transformer language models'
    },
    {
      category: 'ai',
      tag: 'Model Training',
      difficulty: 'Hard',
      question: 'Which combination best diagnoses and fixes high variance (overfitting) in a model?',
      options: [
        'High training accuracy with low validation accuracy — fix with Dropout, L2 decay, or more data',
        'Low training accuracy and low validation accuracy — fix by removing hidden layers',
        'Zero training loss on test data — fix by increasing the learning rate to 10',
        'Identical train/test scores — fix by removing cross-validation'
      ],
      correctIndex: 0,
      hint: 'Overfitting means memorizing training noise rather than generalizing to unseen validation data.',
      explanation: 'High variance shows up as a wide gap between training and validation performance. Regularization (Dropout, L2) and data augmentation improve generalization.',
      deepTopic: 'Bias-variance tradeoff and preventing overfitting in machine learning'
    },
    // CS & Algorithms
    {
      category: 'cs',
      tag: 'Algorithms',
      difficulty: 'Easy',
      question: 'What is the worst-case time complexity of Binary Search on a sorted array of n elements?',
      options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'],
      correctIndex: 0,
      hint: 'Each comparison eliminates half of the remaining search space.',
      explanation: 'Halving n elements at each step takes at most log2(n) steps, giving O(log n) time complexity.',
      deepTopic: 'Binary Search algorithm and logarithmic time complexity'
    },
    {
      category: 'cs',
      tag: 'Data Structures',
      difficulty: 'Medium',
      question: 'Which data structure is used by Breadth-First Search (BFS) to traverse a graph level by level?',
      options: ['Queue (FIFO)', 'Stack (LIFO)', 'Min-Heap only', 'Disjoint Set Union'],
      correctIndex: 0,
      hint: 'You want to visit nodes in the exact order they were discovered (First-In, First-Out).',
      explanation: 'BFS enqueues neighbors and dequeues the oldest discovered vertex first (FIFO), ensuring shortest-path level-order traversal in unweighted graphs.',
      deepTopic: 'Graph traversal: Breadth-First Search (BFS) vs Depth-First Search (DFS)'
    },
    {
      category: 'cs',
      tag: 'Databases',
      difficulty: 'Hard',
      question: 'In ACID database transactions, what does "Isolation" guarantee?',
      options: [
        'Concurrent transactions execute without interfering or exposing partial uncommitted state to each other',
        'Data is encrypted on disk using AES-256',
        'All tables are stored on separate physical servers',
        'Queries automatically bypass indexes during peak load'
      ],
      correctIndex: 0,
      hint: 'Think about two users updating the same bank balance at the exact same millisecond.',
      explanation: 'Isolation prevents concurrency anomalies (dirty reads, non-repeatable reads) so concurrent transactions appear serialized.',
      deepTopic: 'ACID properties in relational database systems'
    },
    // Science (Biology & Physics)
    {
      category: 'science',
      tag: 'Cell Biology',
      difficulty: 'Easy',
      question: 'Which molecule serves as the primary energy currency produced inside mitochondria?',
      options: [
        'Adenosine Triphosphate (ATP)',
        'Deoxyribonucleic Acid (DNA)',
        'Chlorophyll-a',
        'Sodium Chloride (NaCl)'
      ],
      correctIndex: 0,
      hint: 'Its third phosphate bond releases energy when hydrolyzed to ADP.',
      explanation: 'ATP stores chemical energy in high-energy phosphate bonds, powering cellular transport, synthesis, and muscle contraction.',
      deepTopic: 'Cellular respiration, mitochondria, and ATP synthesis'
    },
    {
      category: 'science',
      tag: 'Molecular Genetics',
      difficulty: 'Medium',
      question: 'During transcription, which enzyme synthesizes a complementary mRNA strand from a DNA template?',
      options: ['RNA Polymerase', 'DNA Helicase', 'ATP Synthase', 'Ligase'],
      correctIndex: 0,
      hint: 'It reads the DNA template strand and builds an RNA polymer.',
      explanation: 'RNA Polymerase binds to the promoter region, unwinds DNA locally, and catalyzes RNA strand elongation from 5′ to 3′.',
      deepTopic: 'Central Dogma of molecular biology: DNA replication, transcription, and translation'
    },
    {
      category: 'science',
      tag: 'Quantum Physics',
      difficulty: 'Hard',
      question: 'What happens to a qubit in superposition when an observer performs a projective measurement?',
      options: [
        'Its state probabilistically collapses to either |0⟩ or |1⟩ based on squared amplitudes',
        'It duplicates itself into two identical entangled qubits',
        'It permanently maintains both states after measurement',
        'It converts into a classical magnetic hard drive sector'
      ],
      correctIndex: 0,
      hint: 'Recall the Born rule in quantum mechanics.',
      explanation: 'Before measurement a qubit exists in α|0⟩ + β|1⟩; measurement collapses it to |0⟩ with probability |α|² or |1⟩ with probability |β|².',
      deepTopic: 'Quantum superposition, Born rule, and qubit measurement'
    },
    // Math & Logic
    {
      category: 'math',
      tag: 'Calculus',
      difficulty: 'Easy',
      question: 'Geometrically, what does the derivative f′(x) represent at a point on a curve?',
      options: [
        'The instantaneous slope of the tangent line at x',
        'The total area bounded between the curve and the x-axis',
        'The y-intercept of the function',
        'The average of all roots of the polynomial'
      ],
      correctIndex: 0,
      hint: 'Compare tangent slope (derivative) with area under the curve (integral).',
      explanation: 'The derivative measures instantaneous rate of change, visualized as the slope of the tangent line at that point.',
      deepTopic: 'Derivatives, tangent slopes, and rates of change in calculus'
    },
    {
      category: 'math',
      tag: 'Linear Algebra',
      difficulty: 'Medium',
      question: 'What defines an eigenvector v of a square matrix A with eigenvalue λ?',
      options: [
        'A·v = λ·v (multiplying by A only scales v without changing its direction)',
        'A + v = 0 for all vectors v',
        'The determinant of v equals λ',
        'v is always orthogonal to every row of A'
      ],
      correctIndex: 0,
      hint: 'Most vectors rotate when transformed by A; eigenvectors stay along the same span.',
      explanation: 'An eigenvector keeps its direction under linear transformation A, changing only in magnitude (or sign) by scalar factor λ.',
      deepTopic: 'Eigenvalues and eigenvectors in linear algebra and PCA'
    },
    {
      category: 'math',
      tag: 'Probability',
      difficulty: 'Hard',
      question: 'Bayes’ Theorem updates a prior belief P(H) using evidence E according to which formula?',
      options: [
        'P(H|E) = [P(E|H) · P(H)] / P(E)',
        'P(H|E) = P(H) + P(E)',
        'P(H|E) = P(E) / P(H)',
        'P(H|E) = 1 − P(E|H)'
      ],
      correctIndex: 0,
      hint: 'Posterior is proportional to Likelihood times Prior, normalized by Marginal Evidence.',
      explanation: 'Bayes’ Theorem relates conditional probabilities: posterior P(H|E) equals likelihood P(E|H) times prior P(H) divided by evidence P(E).',
      deepTopic: 'Bayes Theorem and conditional probability reasoning'
    }
  ];

  // Dynamic suggested prompt pool (no PDF needed)
  const SUGGESTED_PROMPTS = [
    { label: '🤖 How Self-Attention works in Transformers', query: 'How does Self-Attention work in Transformer AI models?', cat: 'ai' },
    { label: '📉 Gradient Descent & Backpropagation', query: 'Explain backpropagation and gradient descent step by step', cat: 'ai' },
    { label: '⚡ Big-O Complexity & Binary Search', query: 'Explain Binary Search and why its time complexity is O(log n)', cat: 'cs' },
    { label: '🧬 Cellular Respiration & ATP', query: 'How do mitochondria produce ATP during cellular respiration?', cat: 'science' },
    { label: '⚛️ Quantum Superposition & Entanglement', query: 'How do superposition and entanglement work in quantum computing?', cat: 'science' },
    { label: '📐 Eigenvalues, Eigenvectors & PCA', query: 'What are eigenvalues and eigenvectors and why are they useful?', cat: 'math' },
    { label: '🎲 Bayes Theorem Intuition', query: 'Explain Bayes Theorem with an intuitive medical test example', cat: 'math' },
    { label: '🗄️ Database ACID Transactions', query: 'What are ACID properties in relational databases?', cat: 'cs' }
  ];

  // Built-in knowledge snippets so non-PDF questions generate accurate educational content
  const KNOWLEDGE_BASE = [
    {
      keywords: ['transformer', 'attention', 'llm', 'query', 'key', 'value'],
      text: `Transformers are deep learning architectures introduced for sequence modeling without recurrence. Their core innovation is Self-Attention, which enables every token in an input sequence to attend directly to every other token in parallel.

For each token, the model computes three learned vectors: a Query (Q), a Key (K), and a Value (V). Attention scores are calculated via the scaled dot product of Q and K, passed through a Softmax function to create probability weights, and multiplied by V to produce context-aware representations.

Multi-head attention runs several attention heads simultaneously so the model can capture syntactic relationships, coreference, and semantic meaning in different subspaces. Positional encodings are added to token embeddings because self-attention itself is permutation-invariant.`
    },
    {
      keywords: ['gradient', 'backpropagation', 'neural', 'relu', 'overfitting', 'dropout'],
      text: SAMPLE_MATERIALS.ml.text
    },
    {
      keywords: ['binary search', 'big-o', 'complexity', 'algorithm', 'bfs', 'dfs', 'graph', 'acid', 'database'],
      text: `Algorithms are step-by-step procedures evaluated by time and space complexity using Big-O notation. Binary Search locates a target in a sorted array in O(log n) time by repeatedly comparing the midpoint and discarding half of the remaining range.

Graph traversal algorithms explore connected nodes systematically. Breadth-First Search (BFS) uses a First-In-First-Out (FIFO) Queue to visit vertices level by level, guaranteeing the shortest path in unweighted graphs. Depth-First Search (DFS) uses a Stack or recursion to explore as deep as possible before backtracking.

In databases, ACID stands for Atomicity (all-or-nothing transactions), Consistency (valid state transitions), Isolation (concurrent transactions do not expose partial changes), and Durability (committed writes survive crashes).`
    },
    {
      keywords: ['atp', 'mitochondria', 'cell', 'respiration', 'dna', 'rna', 'transcription', 'photosynthesis'],
      text: SAMPLE_MATERIALS.bio.text
    },
    {
      keywords: ['quantum', 'qubit', 'superposition', 'entanglement', 'born', 'decoherence'],
      text: SAMPLE_MATERIALS.quantum.text
    },
    {
      keywords: ['eigenvalue', 'eigenvector', 'bayes', 'derivative', 'calculus', 'probability', 'linear algebra', 'matrix'],
      text: `Mathematics provides the formal foundation for modeling change, space, and uncertainty. In calculus, the derivative f'(x) measures the instantaneous rate of change and equals the slope of the tangent line at x, while integration accumulates area under a curve.

In linear algebra, an eigenvector v of matrix A satisfies A·v = λ·v, meaning the transformation only stretches or flips v by the scalar eigenvalue λ without rotating it off its span. Eigen-decomposition powers Principal Component Analysis (PCA) for dimensionality reduction.

In probability, Bayes' Theorem updates a prior probability P(H) after observing evidence E via P(H|E) = [P(E|H) · P(H)] / P(E), forming the backbone of Bayesian inference and diagnostic reasoning.`
    }
  ];

  // ---------- Application State ----------
  const state = {
    student: null,
    pdf: null,
    currentStage: 1,
    activeResult: null,
    geminiKey: sessionStorage.getItem('edubot_gemini_key') || '',
    theme: localStorage.getItem('edubot_theme') || 'dark',
    xp: 0,
    history: [],
    arena: {
      topic: 'auto',
      difficulty: 'all',
      currentQuestion: null,
      answered: false,
      streak: 0,
      correct: 0,
      total: 0,
      seenIndices: []
    },
    promptSeed: 0
  };

  // ---------- DOM References ----------
  const el = {
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    apiConfigBtn: document.getElementById('apiConfigBtn'),
    engineModeLabel: document.getElementById('engineModeLabel'),
    studentBadge: document.getElementById('studentBadge'),
    studentAvatar: document.getElementById('studentAvatar'),
    badgeName: document.getElementById('badgeName'),
    badgeDetails: document.getElementById('badgeDetails'),
    xpBadge: document.getElementById('xpBadge'),
    logoutBtn: document.getElementById('logoutBtn'),
    pipelineSteps: Array.from(document.querySelectorAll('.pipeline-step')),

    loginView: document.getElementById('loginView'),
    loginForm: document.getElementById('loginForm'),
    studentName: document.getElementById('studentName'),
    studentId: document.getElementById('studentId'),
    studentGrade: document.getElementById('studentGrade'),
    learningGoal: document.getElementById('learningGoal'),
    loginError: document.getElementById('loginError'),
    demoLoginBtn: document.getElementById('demoLoginBtn'),

    workspaceView: document.getElementById('workspaceView'),
    clearInputBtn: document.getElementById('clearInputBtn'),
    dropZone: document.getElementById('dropZone'),
    pdfInput: document.getElementById('pdfInput'),
    pdfStatus: document.getElementById('pdfStatus'),
    pdfFileName: document.getElementById('pdfFileName'),
    pdfMeta: document.getElementById('pdfMeta'),
    removePdfBtn: document.getElementById('removePdfBtn'),
    sampleChips: Array.from(document.querySelectorAll('.chip[data-sample]')),
    refreshPromptsBtn: document.getElementById('refreshPromptsBtn'),
    liveSuggestedList: document.getElementById('liveSuggestedList'),
    questionInput: document.getElementById('questionInput'),
    inputError: document.getElementById('inputError'),
    processBtn: document.getElementById('processBtn'),
    openLiveChallengeBtn: document.getElementById('openLiveChallengeBtn'),

    totalSessionsBadge: document.getElementById('totalSessionsBadge'),
    statQuestions: document.getElementById('statQuestions'),
    statQuizAvg: document.getElementById('statQuizAvg'),
    statPdfs: document.getElementById('statPdfs'),
    historyList: document.getElementById('historyList'),

    liveArenaCard: document.getElementById('liveArenaCard'),
    arenaStreakPill: document.getElementById('arenaStreakPill'),
    arenaAccuracyPill: document.getElementById('arenaAccuracyPill'),
    arenaTopicPills: Array.from(document.querySelectorAll('#arenaTopicPills .topic-pill')),
    arenaDifficulty: document.getElementById('arenaDifficulty'),
    arenaQuestionBox: document.getElementById('arenaQuestionBox'),
    arenaQTag: document.getElementById('arenaQTag'),
    arenaQDiff: document.getElementById('arenaQDiff'),
    arenaQuestionText: document.getElementById('arenaQuestionText'),
    arenaOptions: document.getElementById('arenaOptions'),
    arenaHintBox: document.getElementById('arenaHintBox'),
    arenaFeedbackBox: document.getElementById('arenaFeedbackBox'),
    arenaHintBtn: document.getElementById('arenaHintBtn'),
    arenaExplainDeepBtn: document.getElementById('arenaExplainDeepBtn'),
    arenaNextBtn: document.getElementById('arenaNextBtn'),

    processingCard: document.getElementById('processingCard'),
    processPercent: document.getElementById('processPercent'),
    processProgressBar: document.getElementById('processProgressBar'),
    processStepsList: Array.from(document.querySelectorAll('#processStepsList li')),

    resultsCard: document.getElementById('resultsCard'),
    resultTopicTitle: document.getElementById('resultTopicTitle'),
    resultMeta: document.getElementById('resultMeta'),
    backToArenaBtn: document.getElementById('backToArenaBtn'),
    speakBtn: document.getElementById('speakBtn'),
    exportBtn: document.getElementById('exportBtn'),
    tabBtns: Array.from(document.querySelectorAll('.tab-btn')),
    tabPanels: {
      answer: document.getElementById('tab-answer'),
      summary: document.getElementById('tab-summary'),
      quiz: document.getElementById('tab-quiz')
    },

    answerContent: document.getElementById('answerContent'),
    conceptTags: document.getElementById('conceptTags'),
    citationsWrap: document.getElementById('citationsWrap'),
    citationsList: document.getElementById('citationsList'),

    summaryOverviewText: document.getElementById('summaryOverviewText'),
    summaryBullets: document.getElementById('summaryBullets'),
    flashcardsGrid: document.getElementById('flashcardsGrid'),

    quizScoreBanner: document.getElementById('quizScoreBanner'),
    quizContainer: document.getElementById('quizContainer'),
    submitQuizBtn: document.getElementById('submitQuizBtn'),
    retryQuizBtn: document.getElementById('retryQuizBtn'),

    apiModal: document.getElementById('apiModal'),
    closeModalBackdrop: document.getElementById('closeModalBackdrop'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    geminiKeyInput: document.getElementById('geminiKeyInput'),
    saveApiBtn: document.getElementById('saveApiBtn'),
    clearApiBtn: document.getElementById('clearApiBtn')
  };

  // ---------- Helpers ----------
  const STOP_WORDS = new Set([
    'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'in', 'to', 'of', 'for',
    'with', 'by', 'from', 'that', 'this', 'these', 'those', 'it', 'its', 'are',
    'was', 'were', 'be', 'been', 'being', 'as', 'or', 'but', 'if', 'into', 'than',
    'then', 'can', 'could', 'will', 'would', 'should', 'how', 'what', 'why', 'when',
    'where', 'who', 'does', 'do', 'did', 'has', 'have', 'had', 'their', 'they',
    'such', 'also', 'more', 'most', 'other', 'about', 'each', 'between', 'during',
    'through', 'used', 'using', 'known', 'called', 'because', 'while', 'rather'
  ]);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function tokenize(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  }

  function splitSentences(text) {
    return (text || '')
      .replace(/\s+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 24);
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function setPipelineStage(stageNum) {
    state.currentStage = stageNum;
    el.pipelineSteps.forEach((stepEl) => {
      const n = Number(stepEl.dataset.stage);
      stepEl.classList.toggle('active', n === stageNum);
      stepEl.classList.toggle('completed', n < stageNum);
    });
  }

  function updateEngineLabel() {
    el.engineModeLabel.textContent = state.geminiKey ? 'Gemini Live API' : 'Smart Local AI';
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('edubot_theme', theme);
    el.themeToggleBtn.textContent = theme === 'dark' ? '🌙 Dark' : '☀️ Light';
  }

  el.themeToggleBtn.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  function awardXP(amount) {
    if (!state.student) return;
    state.xp += amount;
    el.xpBadge.textContent = `🔥 ${state.xp} XP`;
    try {
      localStorage.setItem(`edubot_xp_${state.student.id}`, String(state.xp));
    } catch {
      // Ignore storage error
    }
  }

  // ---------- Stage 1: Student Login ----------
  function loadStudentData(studentId) {
    try {
      const raw = localStorage.getItem(`edubot_history_${studentId}`);
      state.history = raw ? JSON.parse(raw) : [];
      state.xp = Number(localStorage.getItem(`edubot_xp_${studentId}`) || 0);
    } catch {
      state.history = [];
      state.xp = 0;
    }
    el.xpBadge.textContent = `🔥 ${state.xp} XP`;
    renderStudentStats();
  }

  function saveStudentHistory() {
    if (!state.student) return;
    try {
      localStorage.setItem(
        `edubot_history_${state.student.id}`,
        JSON.stringify(state.history.slice(0, 15))
      );
    } catch {
      // Ignore storage quota issues
    }
  }

  function loginStudent(student) {
    state.student = student;
    el.studentAvatar.textContent = student.name.trim().charAt(0).toUpperCase();
    el.badgeName.textContent = student.name;
    el.badgeDetails.textContent = `${student.id} • ${student.grade}`;
    el.studentBadge.classList.remove('hidden');

    el.loginView.classList.add('hidden');
    el.workspaceView.classList.remove('hidden');
    setPipelineStage(2);
    loadStudentData(student.id);
    renderSuggestedLivePrompts();
    loadNextLiveQuestion();
  }

  function logoutStudent() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    state.student = null;
    state.pdf = null;
    state.activeResult = null;
    el.studentBadge.classList.add('hidden');
    el.workspaceView.classList.add('hidden');
    el.loginView.classList.remove('hidden');
    resetInputPanel();
    el.resultsCard.classList.add('hidden');
    el.processingCard.classList.add('hidden');
    el.liveArenaCard.classList.remove('hidden');
    setPipelineStage(1);
  }

  el.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.studentName.value.trim();
    const id = el.studentId.value.trim();
    if (!name || !id) {
      el.loginError.textContent = 'Please enter both your Full Name and Student ID to continue.';
      el.loginError.classList.remove('hidden');
      return;
    }
    el.loginError.classList.add('hidden');
    loginStudent({
      name,
      id,
      grade: el.studentGrade.value,
      goal: el.learningGoal.value
    });
  });

  el.demoLoginBtn.addEventListener('click', () => {
    el.studentName.value = 'Aarav Sharma';
    el.studentId.value = 'STU-2026-104';
    el.studentGrade.value = 'B.Tech Computer Science';
    el.learningGoal.value = 'Exam Prep';
    el.loginError.classList.add('hidden');
    loginStudent({
      name: 'Aarav Sharma',
      id: 'STU-2026-104',
      grade: 'B.Tech Computer Science',
      goal: 'Exam Prep'
    });
  });

  el.logoutBtn.addEventListener('click', logoutStudent);

  // ---------- Stage 2: Question, Suggested AI Live Prompts & PDF Upload ----------
  function renderSuggestedLivePrompts() {
    const start = (state.promptSeed * 3) % SUGGESTED_PROMPTS.length;
    const picked = [];
    for (let i = 0; i < 3; i += 1) {
      picked.push(SUGGESTED_PROMPTS[(start + i) % SUGGESTED_PROMPTS.length]);
    }
    el.liveSuggestedList.innerHTML = picked
      .map(
        (p, idx) => `
      <button type="button" class="live-prompt-btn" data-prompt-idx="${idx}">
        <span>${escapeHtml(p.label)}</span>
        <span class="arrow">Ask AI →</span>
      </button>
    `
      )
      .join('');

    el.liveSuggestedList.querySelectorAll('.live-prompt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const promptObj = picked[Number(btn.dataset.promptIdx)];
        if (!promptObj) return;
        el.questionInput.value = promptObj.query;
        handleProcess();
      });
    });
  }

  el.refreshPromptsBtn.addEventListener('click', () => {
    state.promptSeed += 1;
    renderSuggestedLivePrompts();
  });

  function showPdfReady(fileName, pages, text) {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    state.pdf = { name: fileName, pages, text, wordCount: words };
    el.pdfFileName.textContent = fileName;
    el.pdfMeta.textContent = `${pages} page${pages === 1 ? '' : 's'} • ${words.toLocaleString()} words extracted`;
    el.pdfStatus.classList.remove('hidden');
    el.inputError.classList.add('hidden');
  }

  function removePdf() {
    state.pdf = null;
    el.pdfInput.value = '';
    el.pdfStatus.classList.add('hidden');
  }

  function resetInputPanel() {
    removePdf();
    el.questionInput.value = '';
    el.inputError.classList.add('hidden');
    document.querySelector('input[name="genMode"][value="all"]').checked = true;
  }

  async function extractTextFromFile(file) {
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext === 'txt' || ext === 'md') {
      const text = await file.text();
      return { pages: 1, text };
    }

    if (ext === 'pdf') {
      const buffer = await file.arrayBuffer();
      if (window.pdfjsLib) {
        try {
          const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
          const pageTexts = [];
          for (let i = 1; i <= pdf.numPages; i += 1) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            pageTexts.push(content.items.map((item) => item.str).join(' '));
          }
          const combined = pageTexts.join('\n\n').replace(/\s+/g, ' ').trim();
          if (combined.length > 15) {
            return { pages: pdf.numPages, text: combined };
          }
        } catch (err) {
          console.warn('PDF.js fallback triggered:', err);
        }
      }

      const raw = new TextDecoder('latin1').decode(buffer);
      const matches = [...raw.matchAll(/\(([^()\\]{3,120})\)/g)].map((m) => m[1]);
      const fallbackText = matches.join(' ').replace(/\s+/g, ' ').trim();
      if (fallbackText.length > 20) {
        return { pages: 1, text: fallbackText };
      }
      throw new Error(
        'Could not extract selectable text from this PDF. Try a text-based PDF, a sample PDF, or AI Live Questions.'
      );
    }

    throw new Error('Unsupported file type. Please upload a .pdf, .txt, or .md file.');
  }

  async function handleFileSelection(file) {
    if (!file) return;
    el.inputError.classList.add('hidden');
    el.pdfFileName.textContent = `Reading ${file.name}...`;
    el.pdfMeta.textContent = 'Extracting text...';
    el.pdfStatus.classList.remove('hidden');

    try {
      const { pages, text } = await extractTextFromFile(file);
      showPdfReady(file.name, pages, text);
    } catch (err) {
      removePdf();
      el.inputError.textContent = err.message;
      el.inputError.classList.remove('hidden');
    }
  }

  el.dropZone.addEventListener('click', () => el.pdfInput.click());
  el.dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.pdfInput.click();
    }
  });
  el.pdfInput.addEventListener('change', (e) => handleFileSelection(e.target.files[0]));
  el.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    el.dropZone.classList.add('dragover');
  });
  el.dropZone.addEventListener('dragleave', () => el.dropZone.classList.remove('dragover'));
  el.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    el.dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleFileSelection(e.dataTransfer.files[0]);
  });

  el.removePdfBtn.addEventListener('click', removePdf);
  el.clearInputBtn.addEventListener('click', resetInputPanel);

  el.sampleChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const sample = SAMPLE_MATERIALS[chip.dataset.sample];
      if (!sample) return;
      showPdfReady(sample.fileName, sample.pages, sample.text);
      el.questionInput.value = sample.defaultQuestion;
    });
  });

  // ---------- AI Live Question Arena (No PDF Required) ----------
  function getCourseDefaultTopic() {
    if (!state.student) return 'all';
    const g = state.student.grade.toLowerCase();
    if (g.includes('biology')) return 'science';
    if (g.includes('data')) return 'math';
    if (g.includes('computer')) return 'ai';
    return 'all';
  }

  function updateArenaStatsUI() {
    el.arenaStreakPill.textContent = `🔥 Streak: ${state.arena.streak}`;
    el.arenaAccuracyPill.textContent = `${state.arena.correct} / ${state.arena.total} Correct`;
  }

  function pickLiveQuestion() {
    const activeCat =
      state.arena.topic === 'auto' ? getCourseDefaultTopic() : state.arena.topic;
    const diff = state.arena.difficulty;

    let pool = LIVE_QUESTION_BANK.map((q, idx) => ({ ...q, _idx: idx })).filter((q) => {
      const catOk = activeCat === 'all' || q.category === activeCat;
      const diffOk = diff === 'all' || q.difficulty === diff;
      return catOk && diffOk;
    });

    if (!pool.length) {
      pool = LIVE_QUESTION_BANK.map((q, idx) => ({ ...q, _idx: idx }));
    }

    const unseen = pool.filter((q) => !state.arena.seenIndices.includes(q._idx));
    const candidates = unseen.length ? unseen : pool;
    if (!unseen.length) state.arena.seenIndices = [];

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    state.arena.seenIndices.push(chosen._idx);

    // Shuffle options cleanly while tracking correct answer
    const correctText = chosen.options[chosen.correctIndex];
    const shuffled = [...chosen.options].sort(() => Math.random() - 0.5);
    return {
      ...chosen,
      options: shuffled,
      correctIndex: shuffled.indexOf(correctText)
    };
  }

  function renderArenaQuestion(q) {
    state.arena.currentQuestion = q;
    state.arena.answered = false;

    el.arenaQTag.textContent = q.tag;
    el.arenaQDiff.textContent = q.difficulty;
    el.arenaQuestionText.textContent = q.question;
    el.arenaHintBox.classList.add('hidden');
    el.arenaFeedbackBox.classList.add('hidden');
    el.arenaFeedbackBox.classList.remove('ok', 'bad');

    el.arenaOptions.innerHTML = q.options
      .map(
        (opt, idx) => `
      <button type="button" class="quiz-option" data-arena-opt="${idx}">
        <strong>${String.fromCharCode(65 + idx)}.</strong>
        <span>${escapeHtml(opt)}</span>
      </button>
    `
      )
      .join('');

    el.arenaOptions.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => handleArenaAnswer(Number(btn.dataset.arenaOpt)));
    });
  }

  function handleArenaAnswer(chosenIdx) {
    if (state.arena.answered || !state.arena.currentQuestion) return;
    state.arena.answered = true;
    const q = state.arena.currentQuestion;
    const isCorrect = chosenIdx === q.correctIndex;

    state.arena.total += 1;
    if (isCorrect) {
      state.arena.correct += 1;
      state.arena.streak += 1;
      awardXP(25);
    } else {
      state.arena.streak = 0;
    }
    updateArenaStatsUI();

    el.arenaOptions.querySelectorAll('.quiz-option').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add('correct');
      else if (idx === chosenIdx && !isCorrect) btn.classList.add('incorrect');
    });

    el.arenaFeedbackBox.classList.remove('hidden');
    el.arenaFeedbackBox.classList.add(isCorrect ? 'ok' : 'bad');
    el.arenaFeedbackBox.innerHTML = `
      <strong>${isCorrect ? '✅ Correct! (+25 XP)' : '❌ Not quite!'}</strong>
      <p>${escapeHtml(q.explanation)}</p>
    `;
  }

  async function loadNextLiveQuestion() {
    if (state.geminiKey) {
      el.arenaQuestionText.textContent = 'Generating fresh AI Live Question with Gemini...';
      el.arenaOptions.innerHTML = '';
      el.arenaHintBox.classList.add('hidden');
      el.arenaFeedbackBox.classList.add('hidden');
      try {
        const subjectLabel =
          state.arena.topic === 'auto'
            ? state.student?.grade || 'Computer Science & Science'
            : state.arena.topic;
        const diffLabel = state.arena.difficulty === 'all' ? 'Medium' : state.arena.difficulty;
        const prompt = `Create 1 multiple-choice study question for a student studying ${subjectLabel} at ${diffLabel} difficulty.
Return ONLY JSON:
{"tag":"Short Topic","difficulty":"${diffLabel}","question":"...","options":["A","B","C","D"],"correctIndex":0,"hint":"short hint","explanation":"clear explanation","deepTopic":"topic name"}`;
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          state.geminiKey
        )}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });
        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
          if (parsed.question && Array.isArray(parsed.options) && parsed.options.length === 4) {
            renderArenaQuestion(parsed);
            return;
          }
        }
      } catch (err) {
        console.warn('Gemini Live Question fallback to local bank:', err);
      }
    }

    renderArenaQuestion(pickLiveQuestion());
  }

  el.arenaTopicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      el.arenaTopicPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.arena.topic = pill.dataset.topic;
      loadNextLiveQuestion();
    });
  });

  el.arenaDifficulty.addEventListener('change', () => {
    state.arena.difficulty = el.arenaDifficulty.value;
    loadNextLiveQuestion();
  });

  el.arenaHintBtn.addEventListener('click', () => {
    if (!state.arena.currentQuestion) return;
    el.arenaHintBox.innerHTML = `<strong>💡 AI Hint:</strong> ${escapeHtml(
      state.arena.currentQuestion.hint
    )}`;
    el.arenaHintBox.classList.remove('hidden');
  });

  el.arenaNextBtn.addEventListener('click', loadNextLiveQuestion);

  el.arenaExplainDeepBtn.addEventListener('click', () => {
    if (!state.arena.currentQuestion) return;
    el.questionInput.value =
      state.arena.currentQuestion.deepTopic || state.arena.currentQuestion.question;
    handleProcess();
  });

  function showArenaView() {
    el.processingCard.classList.add('hidden');
    el.resultsCard.classList.add('hidden');
    el.liveArenaCard.classList.remove('hidden');
    setPipelineStage(2);
  }

  el.openLiveChallengeBtn.addEventListener('click', () => {
    showArenaView();
    loadNextLiveQuestion();
  });
  el.backToArenaBtn.addEventListener('click', showArenaView);

  // ---------- Stage 3 & 4: AI Study Engine (PDF + Knowledge-Aware No-PDF) ----------
  function extractKeyConcepts(text, limit = 8) {
    const freq = new Map();
    const tokens = tokenize(text);
    for (const tok of tokens) {
      freq.set(tok, (freq.get(tok) || 0) + 1);
    }
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([word]) => word.charAt(0).toUpperCase() + word.slice(1));
  }

  function rankSentences(sentences, queryTokens) {
    const allFreq = new Map();
    sentences.forEach((s) => {
      tokenize(s).forEach((t) => allFreq.set(t, (allFreq.get(t) || 0) + 1));
    });

    return sentences
      .map((sentence, index) => {
        const sTokens = tokenize(sentence);
        let score = 0;
        for (const t of sTokens) {
          score += (allFreq.get(t) || 0) * 0.25;
          if (queryTokens.includes(t)) score += 4.5;
        }
        if (/\b(is|are|means|refers to|consists of|occurs when|allows|guarantees)\b/i.test(sentence)) {
          score += 1.5;
        }
        return { sentence, index, score };
      })
      .sort((a, b) => b.score - a.score);
  }

  function resolveKnowledgeText(question) {
    const qLower = (question || '').toLowerCase();
    let bestMatch = null;
    let bestHits = 0;

    for (const entry of KNOWLEDGE_BASE) {
      const hits = entry.keywords.reduce((acc, kw) => acc + (qLower.includes(kw) ? 1 : 0), 0);
      if (hits > bestHits) {
        bestHits = hits;
        bestMatch = entry.text;
      }
    }

    if (bestMatch) return { text: bestMatch, matchedKnowledge: true };

    return {
      matchedKnowledge: false,
      text: `${question} is a foundational concept best mastered by examining its core definition, underlying mechanism, and applied use cases.

At its foundation, ${question} establishes clear relationships between key inputs, governing rules, and observable outcomes. Breaking the concept into smaller sub-components makes complex behavior easy to trace.

In practice, understanding ${question} requires comparing standard cases against edge cases and constraints. Active recall through targeted practice questions and concise flashcards reinforces long-term retention for exams.`
    };
  }

  function generateQuizFromText(sentences, concepts, topic) {
    const quiz = [];
    const usedTerms = new Set();

    for (const s of sentences) {
      if (quiz.length >= 4) break;
      const words = s
        .replace(/[^a-zA-Z0-9\s-]/g, '')
        .split(/\s+/)
        .filter((w) => w.length >= 5 && !STOP_WORDS.has(w.toLowerCase()));

      const candidate = words.find((w) => !usedTerms.has(w.toLowerCase()));
      if (!candidate) continue;

      usedTerms.add(candidate.toLowerCase());
      const blanked = s.replace(new RegExp(`\\b${candidate}\\b`), '________');
      if (blanked === s) continue;

      const distractorPool = concepts
        .filter((c) => c.toLowerCase() !== candidate.toLowerCase())
        .concat(['Algorithmic Bias', 'Thermal Equilibrium', 'Static Binding', 'Linear Regression', 'Entropy Decay']);

      const distractors = [];
      for (const d of distractorPool) {
        if (distractors.length >= 3) break;
        if (!distractors.some((x) => x.toLowerCase() === d.toLowerCase())) {
          distractors.push(d);
        }
      }

      const options = [candidate, ...distractors].sort(() => Math.random() - 0.5);
      quiz.push({
        question: `Complete the key statement: "${blanked}"`,
        options,
        correctIndex: options.indexOf(candidate),
        explanation: `Correct term: "${candidate}". Context: ${s}`
      });
    }

    if (quiz.length < 3) {
      const mainConcept = concepts[0] || topic;
      const fallbackQuestions = [
        {
          question: `Which study strategy best reinforces long-term retention of "${mainConcept}"?`,
          options: [
            'Active recall paired with spaced practice quizzes',
            'Passively re-reading the same paragraph once',
            'Skipping definitions and memorizing page numbers',
            'Avoiding practice problems before exams'
          ],
          correctIndex: 0,
          explanation: 'Active recall and self-testing strengthen memory retrieval pathways far better than passive rereading.'
        },
        {
          question: `When analyzing "${topic}", what is the primary purpose of summarizing key concepts?`,
          options: [
            'To compress core relationships into testable takeaways',
            'To discard all technical vocabulary from the notes',
            'To replace understanding with random guesses',
            'To increase document length without adding clarity'
          ],
          correctIndex: 0,
          explanation: 'Summaries distill complex material into structured, high-signal concepts for rapid review.'
        },
        {
          question: `Which approach helps verify true mastery of "${mainConcept}"?`,
          options: [
            'Explaining the concept in your own words and solving applied questions',
            'Highlighting every sentence on the page',
            'Ignoring edge cases and constraints',
            'Relying only on the title of the chapter'
          ],
          correctIndex: 0,
          explanation: 'Articulating concepts clearly and answering applied questions exposes gaps in understanding.'
        }
      ];
      for (const fq of fallbackQuestions) {
        if (quiz.length >= 3) break;
        quiz.push(fq);
      }
    }

    return quiz;
  }

  function runLocalStudyEngine(question, pdf) {
    let sourceText = '';
    let sourceType = 'Built-in Knowledge';
    if (pdf && pdf.text) {
      sourceText = pdf.text;
      sourceType = `PDF: ${pdf.name}`;
    } else {
      const resolved = resolveKnowledgeText(question);
      sourceText = resolved.text;
      sourceType = resolved.matchedKnowledge ? 'AI Live Knowledge Base' : 'Smart Local AI Tutor';
    }

    const topicTitle = question || (pdf ? pdf.name.replace(/\.[^.]+$/, '').replace(/_/g, ' ') : 'Study Session');
    const queryTokens = tokenize(question || sourceText.slice(0, 200));
    const sentences = splitSentences(sourceText);
    const ranked = rankSentences(sentences, queryTokens);
    const concepts = extractKeyConcepts(`${question} ${sourceText}`, 8);

    const topRelevant = ranked.slice(0, 4).map((r) => r.sentence);
    const answerParagraphs = [
      pdf && question
        ? `Based on "${pdf.name}", here is the targeted explanation (${state.student.goal} focus):`
        : pdf
        ? `Here is an AI-structured breakdown of "${pdf.name}" tailored for ${state.student.grade}:`
        : `Here is your live AI explanation for "${question}" (${state.student.grade} • ${state.student.goal}):`
    ];

    if (topRelevant.length >= 2) {
      answerParagraphs.push(topRelevant.slice(0, 2).join(' '));
      answerParagraphs.push(topRelevant.slice(2).join(' '));
    } else {
      answerParagraphs.push(sourceText);
    }

    const chronologicalSummary = [...ranked]
      .slice(0, 5)
      .sort((a, b) => a.index - b.index)
      .map((r) => r.sentence);

    const overview =
      chronologicalSummary.slice(0, 2).join(' ') ||
      `Structured overview covering ${concepts.slice(0, 4).join(', ')}.`;

    const bullets = chronologicalSummary.length
      ? chronologicalSummary
      : [
          `Core theme: ${topicTitle}`,
          `Primary concepts: ${concepts.slice(0, 4).join(', ')}`,
          `Recommended focus: Review definitions and practice active recall.`
        ];

    const flashcards = concepts.slice(0, 4).map((concept, idx) => {
      const match =
        sentences.find((s) => s.toLowerCase().includes(concept.toLowerCase())) ||
        bullets[idx % bullets.length];
      return {
        front: `Key Concept: ${concept}`,
        back: match
      };
    });

    const quiz = generateQuizFromText(
      ranked.map((r) => r.sentence),
      concepts,
      topicTitle
    );

    return {
      engine: sourceType,
      topicTitle,
      answerParagraphs: answerParagraphs.filter(Boolean),
      concepts,
      citations: pdf ? topRelevant.slice(0, 3) : [],
      summary: { overview, bullets, flashcards },
      quiz
    };
  }

  async function runGeminiEngine(question, pdf, apiKey) {
    const contextSnippet = pdf ? pdf.text.slice(0, 12000) : '';
    const prompt = `You are EduBot AI helping a ${state.student.grade} student (goal: ${state.student.goal}).
Student Question: ${question || 'Summarize and quiz me on the uploaded study material.'}
${contextSnippet ? `Uploaded Material (${pdf.name}):\n"""${contextSnippet}"""` : 'Note: No PDF was uploaded; provide a clear, accurate educational breakdown.'}

Return ONLY valid JSON with this exact schema:
{
  "topicTitle": "short title",
  "answerParagraphs": ["paragraph 1", "paragraph 2"],
  "concepts": ["concept1", "concept2", "concept3", "concept4", "concept5"],
  "citations": ["short quote from uploaded material if PDF provided, otherwise empty array"],
  "summary": {
    "overview": "2-3 sentence executive summary",
    "bullets": ["key point 1", "key point 2", "key point 3", "key point 4"],
    "flashcards": [
      {"front": "Term or question", "back": "Clear concise explanation"}
    ]
  },
  "quiz": [
    {
      "question": "MCQ question?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Why this answer is correct"
    }
  ]
}`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });

    if (!response.ok) throw new Error(`Gemini API returned status ${response.status}`);
    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Empty response from Gemini API');

    return { engine: 'Gemini 2.5 Flash', ...JSON.parse(rawText) };
  }

  // ---------- Stage 3 Animation & Orchestration ----------
  async function animateProcessingStep(stepName, percent) {
    el.processPercent.textContent = `${percent}%`;
    el.processProgressBar.style.width = `${percent}%`;
    el.processStepsList.forEach((li) => {
      const name = li.dataset.step;
      if (name === stepName) {
        li.classList.remove('done');
        li.classList.add('running');
      } else if (li.classList.contains('running')) {
        li.classList.remove('running');
        li.classList.add('done');
      }
    });
    await sleep(280);
  }

  async function handleProcess() {
    const question = el.questionInput.value.trim();
    const mode = document.querySelector('input[name="genMode"]:checked').value;

    if (!question && !state.pdf) {
      el.inputError.textContent =
        'Enter a question, click any AI Live Question above, or upload a PDF to start.';
      el.inputError.classList.remove('hidden');
      return;
    }

    el.inputError.classList.add('hidden');
    el.processBtn.disabled = true;
    el.liveArenaCard.classList.add('hidden');
    el.resultsCard.classList.add('hidden');
    el.processingCard.classList.remove('hidden');

    el.processStepsList.forEach((li) => li.classList.remove('running', 'done'));
    setPipelineStage(3);

    try {
      await animateProcessingStep('parse', 25);
      await animateProcessingStep('index', 55);

      let result;
      if (state.geminiKey) {
        try {
          await animateProcessingStep('generate', 78);
          result = await runGeminiEngine(question, state.pdf, state.geminiKey);
        } catch (apiErr) {
          console.warn('Gemini API fallback:', apiErr);
          result = runLocalStudyEngine(question, state.pdf);
          result.engine += ' (API Fallback)';
        }
      } else {
        await animateProcessingStep('generate', 80);
        result = runLocalStudyEngine(question, state.pdf);
      }

      setPipelineStage(4);
      await animateProcessingStep('render', 100);
      el.processStepsList.forEach((li) => {
        li.classList.remove('running');
        li.classList.add('done');
      });

      result.mode = mode;
      result.timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      result.hadPdf = Boolean(state.pdf);
      result.pdfName = state.pdf ? state.pdf.name : null;
      result.quizScore = null;

      state.activeResult = result;
      state.history.unshift(result);
      awardXP(50);
      saveStudentHistory();
      renderStudentStats();

      displayResultsToStudent(result, mode, true);
    } finally {
      el.processBtn.disabled = false;
    }
  }

  el.processBtn.addEventListener('click', handleProcess);

  // ---------- Stage 5: Display Results to Student ----------
  function switchTab(tabName) {
    el.tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(el.tabPanels).forEach(([name, panel]) => {
      panel.classList.toggle('active', name === tabName);
    });
  }

  el.tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  function renderQuiz(quizItems) {
    el.quizScoreBanner.classList.add('hidden');
    el.submitQuizBtn.classList.remove('hidden');
    el.retryQuizBtn.classList.add('hidden');

    el.quizContainer.innerHTML = quizItems
      .map(
        (item, qIdx) => `
      <div class="quiz-question" data-qindex="${qIdx}">
        <h5>Q${qIdx + 1}. ${escapeHtml(item.question)}</h5>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, oIdx) => `
            <label class="quiz-option">
              <input type="radio" name="quiz_q_${qIdx}" value="${oIdx}" />
              <span>${escapeHtml(opt)}</span>
            </label>
          `
            )
            .join('')}
        </div>
        <div class="quiz-explanation hidden"></div>
      </div>
    `
      )
      .join('');
  }

  async function streamAnswerParagraphs(paragraphs) {
    el.answerContent.innerHTML = '';
    for (const para of paragraphs) {
      const pEl = document.createElement('p');
      el.answerContent.appendChild(pEl);
      const words = para.split(' ');
      for (let i = 0; i < words.length; i += 3) {
        if (state.activeResult?.answerParagraphs !== paragraphs) return;
        pEl.textContent += (i === 0 ? '' : ' ') + words.slice(i, i + 3).join(' ');
        await sleep(16);
      }
    }
  }

  function displayResultsToStudent(result, mode = 'all', animateStream = false) {
    el.processingCard.classList.add('hidden');
    el.liveArenaCard.classList.add('hidden');
    el.resultsCard.classList.remove('hidden');
    setPipelineStage(5);

    el.resultTopicTitle.textContent = result.topicTitle;
    el.resultMeta.textContent = `Generated at ${result.timestamp} via ${result.engine}${
      result.pdfName ? ` • Source: ${result.pdfName}` : ' • No PDF needed'
    }`;

    const paragraphs = result.answerParagraphs || [];
    if (animateStream) {
      streamAnswerParagraphs(paragraphs);
    } else {
      el.answerContent.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    }

    el.conceptTags.innerHTML = (result.concepts || [])
      .map((c) => `<span class="concept-tag">${escapeHtml(c)}</span>`)
      .join('');

    if (result.citations && result.citations.length) {
      el.citationsWrap.classList.remove('hidden');
      el.citationsList.innerHTML = result.citations
        .map((c) => `<div class="citation-card">“${escapeHtml(c)}”</div>`)
        .join('');
    } else {
      el.citationsWrap.classList.add('hidden');
    }

    el.summaryOverviewText.textContent = result.summary?.overview || '';
    el.summaryBullets.innerHTML = (result.summary?.bullets || [])
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join('');

    el.flashcardsGrid.innerHTML = (result.summary?.flashcards || [])
      .map(
        (card) => `
      <div class="flashcard" tabindex="0" role="button" aria-label="Flip flashcard">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <span class="flashcard-label">Concept (Click to Flip)</span>
            <span>${escapeHtml(card.front)}</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="flashcard-label">Explanation</span>
            <span>${escapeHtml(card.back)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    el.flashcardsGrid.querySelectorAll('.flashcard').forEach((cardEl) => {
      const toggle = () => cardEl.classList.toggle('flipped');
      cardEl.addEventListener('click', toggle);
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    renderQuiz(result.quiz || []);

    if (mode === 'summary') switchTab('summary');
    else if (mode === 'quiz') switchTab('quiz');
    else switchTab('answer');
  }

  // Quiz Grading
  el.submitQuizBtn.addEventListener('click', () => {
    const result = state.activeResult;
    if (!result || !result.quiz) return;

    let score = 0;
    const questionEls = el.quizContainer.querySelectorAll('.quiz-question');

    questionEls.forEach((qEl, idx) => {
      const item = result.quiz[idx];
      const selected = qEl.querySelector(`input[name="quiz_q_${idx}"]:checked`);
      const chosenIdx = selected ? Number(selected.value) : -1;
      const optionLabels = qEl.querySelectorAll('.quiz-option');

      optionLabels.forEach((lbl, oIdx) => {
        lbl.classList.remove('correct', 'incorrect');
        lbl.querySelector('input').disabled = true;
        if (oIdx === item.correctIndex) {
          lbl.classList.add('correct');
        } else if (oIdx === chosenIdx && chosenIdx !== item.correctIndex) {
          lbl.classList.add('incorrect');
        }
      });

      if (chosenIdx === item.correctIndex) score += 1;

      const expEl = qEl.querySelector('.quiz-explanation');
      expEl.textContent = item.explanation;
      expEl.classList.remove('hidden');
    });

    const total = result.quiz.length;
    const pct = Math.round((score / total) * 100);
    el.quizScoreBanner.textContent = `Score: ${score} / ${total} (${pct}%)`;
    el.quizScoreBanner.classList.remove('hidden');
    el.submitQuizBtn.classList.add('hidden');
    el.retryQuizBtn.classList.remove('hidden');

    awardXP(score * 15 + 10);
    result.quizScore = pct;
    saveStudentHistory();
    renderStudentStats();
  });

  el.retryQuizBtn.addEventListener('click', () => {
    if (!state.activeResult) return;
    renderQuiz(state.activeResult.quiz);
  });

  // Student Stats & History
  function renderStudentStats() {
    const sessions = state.history;
    el.totalSessionsBadge.textContent = `${sessions.length} session${sessions.length === 1 ? '' : 's'}`;
    el.statQuestions.textContent = sessions.length;
    el.statPdfs.textContent = sessions.filter((s) => s.hadPdf).length;

    const graded = sessions.filter((s) => typeof s.quizScore === 'number');
    if (graded.length) {
      const avg = Math.round(graded.reduce((sum, s) => sum + s.quizScore, 0) / graded.length);
      el.statQuizAvg.textContent = `${avg}%`;
    } else {
      el.statQuizAvg.textContent = '—';
    }

    if (!sessions.length) {
      el.historyList.innerHTML = '<p class="muted-text">Your recent study sessions will appear here.</p>';
      return;
    }

    el.historyList.innerHTML = sessions
      .slice(0, 8)
      .map(
        (s, idx) => `
      <div class="history-item" data-hindex="${idx}">
        <strong>${escapeHtml(s.topicTitle)}</strong>
        <span>${escapeHtml(s.timestamp)} • ${s.pdfName ? escapeHtml(s.pdfName) : 'AI Live Mode'}${
          typeof s.quizScore === 'number' ? ` • Quiz: ${s.quizScore}%` : ''
        }</span>
      </div>
    `
      )
      .join('');

    el.historyList.querySelectorAll('.history-item').forEach((itemEl) => {
      itemEl.addEventListener('click', () => {
        const item = state.history[Number(itemEl.dataset.hindex)];
        if (!item) return;
        state.activeResult = item;
        displayResultsToStudent(item, item.mode || 'all', false);
      });
    });
  }

  // Read Aloud & Export Notes
  el.speakBtn.addEventListener('click', () => {
    if (!window.speechSynthesis || !state.activeResult) return;
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      el.speakBtn.textContent = '🔊 Listen';
      return;
    }
    const textToRead = [
      state.activeResult.topicTitle,
      ...(state.activeResult.answerParagraphs || [])
    ].join('. ');
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.onend = () => {
      el.speakBtn.textContent = '🔊 Listen';
    };
    el.speakBtn.textContent = '⏹ Stop';
    window.speechSynthesis.speak(utterance);
  });

  el.exportBtn.addEventListener('click', () => {
    const r = state.activeResult;
    if (!r) return;
    const lines = [
      `EDUBOT AI STUDY REPORT`,
      `Student: ${state.student.name} (${state.student.id})`,
      `Course: ${state.student.grade} | Goal: ${state.student.goal}`,
      `Topic: ${r.topicTitle}`,
      `Generated: ${r.timestamp} (${r.engine})`,
      ``,
      `=== ANSWER ===`,
      ...(r.answerParagraphs || []),
      ``,
      `Key Concepts: ${(r.concepts || []).join(', ')}`,
      ``,
      `=== SUMMARY ===`,
      r.summary?.overview || '',
      ``,
      ...(r.summary?.bullets || []).map((b) => `- ${b}`),
      ``,
      `=== PRACTICE QUIZ ===`,
      ...(r.quiz || []).flatMap((q, i) => [
        `Q${i + 1}. ${q.question}`,
        ...q.options.map((o, oi) => `   ${String.fromCharCode(65 + oi)}) ${o}`),
        `   Answer: ${q.options[q.correctIndex]}`,
        ``
      ])
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EduBot_${r.topicTitle.replace(/[^a-z0-9]+/gi, '_').slice(0, 32)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // API Settings Modal
  function openModal() {
    el.geminiKeyInput.value = state.geminiKey;
    el.apiModal.classList.remove('hidden');
  }
  function closeModal() {
    el.apiModal.classList.add('hidden');
  }

  el.apiConfigBtn.addEventListener('click', openModal);
  el.closeModalBtn.addEventListener('click', closeModal);
  el.closeModalBackdrop.addEventListener('click', closeModal);

  el.saveApiBtn.addEventListener('click', () => {
    const key = el.geminiKeyInput.value.trim();
    state.geminiKey = key;
    if (key) sessionStorage.setItem('edubot_gemini_key', key);
    else sessionStorage.removeItem('edubot_gemini_key');
    updateEngineLabel();
    closeModal();
  });

  el.clearApiBtn.addEventListener('click', () => {
    state.geminiKey = '';
    el.geminiKeyInput.value = '';
    sessionStorage.removeItem('edubot_gemini_key');
    updateEngineLabel();
    closeModal();
  });

  // Initialize
  applyTheme(state.theme);
  updateEngineLabel();
  updateArenaStatsUI();
  setPipelineStage(1);
})();
