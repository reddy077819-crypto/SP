import heroLoginImg from '../assets/images/hero_login_sanctuary_1797956120537.jpg';
import workspaceBannerImg from '../assets/images/banner_workspace_desk_1797956120708.jpg';
import aiNeuralImg from '../assets/images/card_ai_neural_1797956119889.jpg';
import cellBiologyImg from '../assets/images/card_cell_biology_1797956119857.jpg';
import quantumPhysicsImg from '../assets/images/card_quantum_physics_1797956120690.jpg';
import focusJournalImg from '../assets/images/card_focus_journal_1797956119945.jpg';
import type { ArenaQuestion, SampleMaterialItem, SuggestedPrompt } from '../types';

export const COURSE_OPTIONS = [
  'B.Tech Computer Science',
  'High School (Grade 12)',
  'B.Sc Data Science',
  'Biology & Pre-Med',
  'Business & Economics',
];

export const GOAL_OPTIONS = [
  'Exam Prep',
  'Concept Mastery',
  'Quick Revision',
];

export const STUDIO_IMAGES = {
  heroLogin: heroLoginImg,
  workspaceBanner: workspaceBannerImg,
  aiNeural: aiNeuralImg,
  cellBiology: cellBiologyImg,
  quantumPhysics: quantumPhysicsImg,
  focusJournal: focusJournalImg,
} as const;

export const VISUAL_GUIDES = [
  {
    id: 'ai',
    category: 'Artificial Intelligence',
    title: 'Transformers & Self-Attention',
    summary:
      'See how Query, Key, and Value projections allow modern language models to connect ideas across an entire paragraph in parallel.',
    image: STUDIO_IMAGES.aiNeural,
    alt: 'Optical glass prism refracting soft teal and amber light next to brass geometric rings',
    readTime: '6 min guide',
    query: 'Explain how Self-Attention and Multi-Head Attention work inside Transformer AI models',
  },
  {
    id: 'bio',
    category: 'Life Sciences',
    title: 'Cellular Respiration & ATP Energy',
    summary:
      'Walk step by step from glycolysis to oxidative phosphorylation to understand how mitochondria power every living cell.',
    image: STUDIO_IMAGES.cellBiology,
    alt: 'Dew-covered translucent emerald fern leaves glowing inside a sunlit botanical conservatory',
    readTime: '5 min guide',
    query: 'How do mitochondria generate ATP across the three stages of cellular respiration?',
  },
  {
    id: 'quantum',
    category: 'Physics & Computing',
    title: 'Superposition & Entanglement',
    summary:
      'Grasp the intuition behind qubits, probability amplitudes, Hadamard gates, and why decoherence makes error correction essential.',
    image: STUDIO_IMAGES.quantumPhysics,
    alt: 'Balanced frosted glass spheres suspended inside brushed brass orbital rings on warm limestone',
    readTime: '7 min guide',
    query: 'How do superposition, entanglement, and quantum gates make qubits different from classical bits?',
  },
  {
    id: 'focus',
    category: 'Study Craft',
    title: 'Active Recall & Spaced Review',
    summary:
      'Build effortless retention by pairing bite-sized flashcards, targeted self-testing, and calm 25-minute deep focus intervals.',
    image: STUDIO_IMAGES.focusJournal,
    alt: 'Overhead flatlay of linen clothbound study notebooks, brass fountain pen, eucalyptus stem, and ceramic coffee cup',
    readTime: '4 min guide',
    query: 'Give me a practical study plan combining active recall, spaced repetition, and Pomodoro focus blocks',
  },
];

export const STUDENT_STORIES = [
  {
    name: 'Meera Nair',
    role: 'M.Sc Machine Learning · Bengaluru',
    quote:
      'Dropping a 14-page paper right before seminar and getting clean bullet takeaways plus four realistic quiz questions cut my prep time in half.',
  },
  {
    name: 'Daniel Okafor',
    role: 'Pre-Med Undergraduate · Toronto',
    quote:
      'The AI Support tutor turned my messy metabolism notes into a clear step-by-step sequence and a calm 7-day revision schedule I actually stuck with.',
  },
  {
    name: 'Sofia Lindqvist',
    role: 'B.Sc Applied Physics · Stockholm',
    quote:
      'Soft rain audio, warm colors, and flip cards that look genuinely crafted—EduBot is the first study tool I look forward to opening at night.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Can I use EduBot Studio without uploading a PDF?',
    a: 'Yes. Ask any question directly in the Study Lab, practice endless drills in the Live Arena, or open the AI Support tutor to break down tasks and draft study plans—no file required.',
  },
  {
    q: 'What file types does the Study Lab support?',
    a: 'You can drag and drop PDF lecture handouts (read directly by our AI), plain text (.txt), and Markdown (.md) notes up to 12 MB, or pick any of the three built-in sample handouts.',
  },
  {
    q: 'How does the AI Support tutor help me finish tasks faster?',
    a: 'Open the AI Support drawer from anywhere inside your studio. One click triggers step-by-step breakdowns, exam cheat sheets, simplified explanations, work checks, or a custom 7-day study plan tailored to your active topic.',
  },
  {
    q: 'Where are my quiz scores and saved sessions stored?',
    a: 'Your study archive, XP level, 7-day rhythm chart, theme vibe, and avatar badge preference are saved right in your browser linked to your student ID so you can revisit them anytime.',
  },
];

export const SAMPLE_MATERIALS: SampleMaterialItem[] = [
  {
    key: 'ml',
    label: 'ML Fundamentals',
    subject: 'Artificial Intelligence',
    fileName: 'Machine_Learning_Fundamentals.pdf',
    pages: 4,
    defaultQuestion: 'How does gradient descent optimize neural networks and prevent overfitting?',
    text: `Machine learning is a branch of artificial intelligence that enables systems to learn patterns from data without being explicitly programmed. Supervised learning trains models using labeled datasets where each input is paired with a known target output. Unsupervised learning discovers hidden structures, such as clusters or latent dimensions, in unlabeled data.

A neural network consists of interconnected layers of artificial neurons: an input layer, one or more hidden layers, and an output layer. Each connection has an adjustable weight, and each neuron applies a non-linear activation function such as ReLU, Sigmoid, or Tanh. Without non-linear activation functions, a deep network collapses into a simple linear transformation.

Backpropagation is the core algorithm used to train neural networks by computing the gradient of the loss function with respect to each weight using the chain rule of calculus. Gradient descent iteratively updates parameters in the opposite direction of the gradient to minimize prediction error. The learning rate controls the step size of each update; too large a rate causes divergence, while too small a rate slows convergence.

Overfitting occurs when a model memorizes noise in the training set rather than learning generalizable patterns, leading to high training accuracy but poor validation performance. Common regularization techniques include L1/L2 weight decay, Dropout (which randomly disables neurons during training), early stopping, and data augmentation. Cross-validation splits data into multiple folds to reliably estimate generalization performance.`,
  },
  {
    key: 'bio',
    label: 'Cell Biology',
    subject: 'Life Sciences',
    fileName: 'Cell_Biology_and_Metabolism.pdf',
    pages: 3,
    defaultQuestion: 'What is the role of mitochondria and ATP in cellular respiration?',
    text: `The cell is the basic structural and functional unit of all living organisms. Prokaryotic cells, such as bacteria, lack a membrane-bound nucleus, whereas eukaryotic cells contain a defined nucleus and specialized membrane-bound organelles.

The plasma membrane is a selectively permeable phospholipid bilayer embedded with proteins that regulate transport of ions, nutrients, and signaling molecules. Passive transport moves substances down their concentration gradient without energy, while active transport requires cellular energy to move molecules against their gradient.

Mitochondria are known as the powerhouses of eukaryotic cells because they generate most of the cell's supply of adenosine triphosphate (ATP) through aerobic respiration. Cellular respiration consists of three main stages: glycolysis in the cytoplasm, the citric acid cycle (Krebs cycle) in the mitochondrial matrix, and oxidative phosphorylation along the inner mitochondrial membrane.

During oxidative phosphorylation, the electron transport chain creates a proton gradient across the inner membrane, driving ATP synthase to convert ADP into ATP. Oxygen serves as the final electron acceptor, combining with protons to form water. In plant cells, chloroplasts perform photosynthesis, capturing light energy in chlorophyll to convert carbon dioxide and water into glucose and oxygen.`,
  },
  {
    key: 'quantum',
    label: 'Quantum Computing',
    subject: 'Physics & Computing',
    fileName: 'Intro_to_Quantum_Computing.pdf',
    pages: 3,
    defaultQuestion: 'How do superposition and entanglement make qubits different from classical bits?',
    text: `Classical computers store information in binary bits that exist strictly in one of two states: 0 or 1. Quantum computers use quantum bits, or qubits, which leverage principles of quantum mechanics to process information in fundamentally different ways.

Superposition allows a qubit to exist in a linear combination of both 0 and 1 states simultaneously until it is measured. Mathematically, a qubit state is represented as a unit vector in a two-dimensional complex vector space. Upon measurement, the superposition collapses probabilistically to either 0 or 1 according to the squared magnitudes of its probability amplitudes.

Quantum entanglement links two or more qubits so tightly that the state of one qubit instantaneously correlates with the state of another, regardless of physical distance. Entangled states cannot be factored into independent single-qubit states and enable quantum algorithms to explore correlated solution spaces efficiently.

Quantum gates, such as the Hadamard gate (which creates superposition) and the CNOT gate (which creates entanglement), manipulate qubit states via reversible unitary transformations. Because qubits are sensitive to environmental noise—a phenomenon called decoherence—quantum error correction encodes logical qubits across multiple physical qubits to preserve computational fidelity.`,
  },
];

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    label: 'Self-Attention in Transformers',
    subject: 'AI & ML',
    query: 'How does Self-Attention work in Transformer AI models?',
  },
  {
    label: 'Gradient Descent & Backpropagation',
    subject: 'AI & ML',
    query: 'Explain backpropagation and gradient descent step by step',
  },
  {
    label: 'Binary Search & O(log n)',
    subject: 'Algorithms',
    query: 'Explain Binary Search and why its time complexity is O(log n)',
  },
  {
    label: 'Cellular Respiration & ATP',
    subject: 'Biology',
    query: 'How do mitochondria produce ATP during cellular respiration?',
  },
  {
    label: 'Superposition & Entanglement',
    subject: 'Quantum',
    query: 'How do superposition and entanglement work in quantum computing?',
  },
  {
    label: 'Eigenvalues & PCA',
    subject: 'Linear Algebra',
    query: 'What are eigenvalues and eigenvectors and why are they useful?',
  },
  {
    label: 'Bayes’ Theorem Intuition',
    subject: 'Probability',
    query: 'Explain Bayes Theorem with an intuitive medical test example',
  },
  {
    label: 'ACID Database Transactions',
    subject: 'Systems',
    query: 'What are ACID properties in relational databases?',
  },
];

export const CURATED_ARENA_QUESTIONS: ArenaQuestion[] = [
  {
    category: 'ai',
    tag: 'Neural Networks',
    difficulty: 'Easy',
    question: 'Why are non-linear activation functions (like ReLU) essential in deep neural networks?',
    options: [
      'Without them, stacked layers collapse into a single linear transformation',
      'They eliminate the need for training data or labels',
      'They permanently lock weights so backpropagation cannot modify them',
      'They reduce dataset file sizes on disk',
    ],
    correctIndex: 0,
    hint: 'Consider what happens when you multiply several linear matrices together in sequence.',
    explanation:
      'A composition of linear functions is always linear. ReLU or Sigmoid introduces non-linearity so networks can approximate complex decision boundaries.',
    deepTopic: 'Neural network activation functions (ReLU, Sigmoid, Tanh) and non-linearity',
    source: 'curated',
  },
  {
    category: 'ai',
    tag: 'Transformers',
    difficulty: 'Medium',
    question: 'What is the primary purpose of Self-Attention inside a Transformer architecture?',
    options: [
      'To let each token weigh the relevance of every other token in the sequence',
      'To compress images into smaller byte arrays before tokenization',
      'To replace gradient descent with manual rule-based branching',
      'To sort vocabulary tokens alphabetically before decoding',
    ],
    correctIndex: 0,
    hint: 'Think about how a pronoun like "it" resolves what earlier noun it refers to.',
    explanation:
      'Self-attention computes Query-Key-Value similarity scores so every token dynamically attends to relevant context across the entire sequence in parallel.',
    deepTopic: 'How Self-Attention works in Transformer language models',
    source: 'curated',
  },
  {
    category: 'ai',
    tag: 'Model Training',
    difficulty: 'Hard',
    question: 'Which signature and remedy best address high variance (overfitting)?',
    options: [
      'High training accuracy with low validation accuracy — apply Dropout, L2 decay, or more data',
      'Low training accuracy and low validation accuracy — remove hidden layers',
      'Zero test loss — increase the learning rate to 10',
      'Identical train and validation scores — disable cross-validation',
    ],
    correctIndex: 0,
    hint: 'Overfitting happens when a model memorizes training noise rather than generalizing.',
    explanation:
      'High variance creates a wide gap between training and validation performance. Regularization (Dropout, L2) and data augmentation improve generalization.',
    deepTopic: 'Bias-variance tradeoff and preventing overfitting in machine learning',
    source: 'curated',
  },
  {
    category: 'cs',
    tag: 'Algorithms',
    difficulty: 'Easy',
    question: 'What is the worst-case time complexity of Binary Search on a sorted array of n elements?',
    options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'],
    correctIndex: 0,
    hint: 'Each comparison eliminates half of the remaining search space.',
    explanation:
      'Halving n elements at each step takes at most log2(n) comparisons, yielding O(log n) worst-case complexity.',
    deepTopic: 'Binary Search algorithm and logarithmic time complexity',
    source: 'curated',
  },
  {
    category: 'cs',
    tag: 'Data Structures',
    difficulty: 'Medium',
    question: 'Which data structure enables Breadth-First Search (BFS) to traverse a graph level by level?',
    options: ['Queue (FIFO)', 'Stack (LIFO)', 'Min-Heap only', 'Disjoint Set Union'],
    correctIndex: 0,
    hint: 'Nodes must be visited in the exact order they were discovered.',
    explanation:
      'BFS enqueues neighbors and dequeues the oldest discovered vertex first (FIFO), guaranteeing shortest paths in unweighted graphs.',
    deepTopic: 'Graph traversal: Breadth-First Search vs Depth-First Search',
    source: 'curated',
  },
  {
    category: 'cs',
    tag: 'Databases',
    difficulty: 'Hard',
    question: 'In ACID database transactions, what does "Isolation" guarantee?',
    options: [
      'Concurrent transactions execute without exposing partial uncommitted state to one another',
      'All tables are encrypted on disk using AES-256',
      'Every table resides on a physically separate host machine',
      'Read queries bypass indexes during peak traffic windows',
    ],
    correctIndex: 0,
    hint: 'Picture two transfers updating the same account balance at the exact same millisecond.',
    explanation:
      'Isolation prevents concurrency anomalies such as dirty reads so concurrent transactions appear serialized.',
    deepTopic: 'ACID properties in relational database systems',
    source: 'curated',
  },
  {
    category: 'science',
    tag: 'Cell Biology',
    difficulty: 'Easy',
    question: 'Which molecule acts as the primary energy currency synthesized inside mitochondria?',
    options: [
      'Adenosine Triphosphate (ATP)',
      'Deoxyribonucleic Acid (DNA)',
      'Chlorophyll-a',
      'Sodium Chloride (NaCl)',
    ],
    correctIndex: 0,
    hint: 'Cleaving its terminal phosphate bond releases usable cellular energy.',
    explanation:
      'ATP stores chemical energy in phosphate bonds, powering active transport, biosynthesis, and mechanical work.',
    deepTopic: 'Cellular respiration, mitochondria, and ATP synthesis',
    source: 'curated',
  },
  {
    category: 'science',
    tag: 'Molecular Genetics',
    difficulty: 'Medium',
    question: 'During transcription, which enzyme synthesizes a complementary mRNA strand from DNA?',
    options: ['RNA Polymerase', 'DNA Helicase', 'ATP Synthase', 'DNA Ligase'],
    correctIndex: 0,
    hint: 'It binds the promoter and builds an RNA polymer along the template.',
    explanation:
      'RNA Polymerase locally unwinds DNA and catalyzes 5′ to 3′ synthesis of a complementary RNA strand.',
    deepTopic: 'Central Dogma of molecular biology: transcription and translation',
    source: 'curated',
  },
  {
    category: 'science',
    tag: 'Quantum Physics',
    difficulty: 'Hard',
    question: 'What occurs when a qubit in superposition undergoes projective measurement?',
    options: [
      'It collapses probabilistically to |0⟩ or |1⟩ according to squared amplitude magnitudes',
      'It duplicates itself into two identical entangled qubits',
      'It permanently retains both basis states simultaneously',
      'It transforms into a deterministic classical magnetic sector',
    ],
    correctIndex: 0,
    hint: 'Recall the Born rule relating probability to state amplitudes.',
    explanation:
      'A qubit α|0⟩ + β|1⟩ collapses to |0⟩ with probability |α|² or |1⟩ with probability |β|² upon measurement.',
    deepTopic: 'Quantum superposition, Born rule, and qubit measurement',
    source: 'curated',
  },
  {
    category: 'math',
    tag: 'Calculus',
    difficulty: 'Easy',
    question: 'Geometrically, what does the derivative f′(x) describe at a point on a smooth curve?',
    options: [
      'The instantaneous slope of the tangent line at x',
      'The signed area enclosed beneath the curve',
      'The vertical intercept of the polynomial',
      'The arithmetic mean of all roots',
    ],
    correctIndex: 0,
    hint: 'Contrast tangent slope with accumulated area.',
    explanation:
      'The derivative captures the instantaneous rate of change, visualized geometrically as the slope of the tangent line.',
    deepTopic: 'Derivatives, tangent slopes, and instantaneous rates of change',
    source: 'curated',
  },
  {
    category: 'math',
    tag: 'Linear Algebra',
    difficulty: 'Medium',
    question: 'What characterizes an eigenvector v of a square matrix A with eigenvalue λ?',
    options: [
      'A·v = λ·v (A scales v without rotating it off its span)',
      'A + v = 0 for every nonzero vector v',
      'The determinant of v equals λ',
      'v is orthogonal to every row of A by definition',
    ],
    correctIndex: 0,
    hint: 'Most vectors change direction under A; eigenvectors only stretch or invert.',
    explanation:
      'An eigenvector preserves its span under linear transformation A, changing only in magnitude or sign by scalar λ.',
    deepTopic: 'Eigenvalues and eigenvectors in linear algebra and PCA',
    source: 'curated',
  },
  {
    category: 'math',
    tag: 'Probability',
    difficulty: 'Hard',
    question: 'Which equation correctly expresses Bayes’ Theorem updating prior P(H) given evidence E?',
    options: [
      'P(H|E) = [P(E|H) · P(H)] / P(E)',
      'P(H|E) = P(H) + P(E)',
      'P(H|E) = P(E) / P(H)',
      'P(H|E) = 1 − P(E|H)',
    ],
    correctIndex: 0,
    hint: 'Posterior equals likelihood times prior, normalized by marginal evidence.',
    explanation:
      'Bayes’ Theorem connects conditional probabilities by normalizing the joint probability P(E|H)·P(H) by the total probability P(E).',
    deepTopic: 'Bayes Theorem and conditional probability reasoning',
    source: 'curated',
  },
];
