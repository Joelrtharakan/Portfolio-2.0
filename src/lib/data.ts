/**
 * Portfolio content.
 *
 * Rules for this file:
 *  - Only verified facts. Every project description here was checked against
 *    its repository (README, dependency manifests or source) on 2026-12-07.
 *  - No LQMS internal / confidential project ever appears here. LQMS appears
 *    only as an employer in `experience`.
 *  - `cover: null` means no genuine screenshot exists yet; the UI renders a
 *    clearly labelled placeholder instead of an illustrative mockup.
 */

/* ───────────────────────────── Projects ───────────────────────────── */

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  status?: string;
  tags: string[];
  repo: { href: string; isPublic: boolean } | null;
  cover: { src: string; alt: string; width: number; height: number } | null;
  featured: boolean;
  /** Optional subtitle completing the project's full title. */
  subtitle?: string;
  /**
   * Concise case study (rendered in Phase 4). Kept deliberately short:
   * what it does, what was built, what was completed, technologies, outcome.
   */
  caseStudy?: {
    overview: string;
    built: { label: string; text: string }[];
    completed: string[];
    techGroups: { label: string; items: string[] }[];
    outcome?: string;
    publication?: { status: string; details: string | null };
    limitations?: string;
  };
}

export const projects: Project[] = [
  {
    slug: 'autoscreenx',
    title: 'AutoScreenX',
    subtitle: 'A Reliability-Aware Explainable AutoML Framework for Early Autism Spectrum Disorder Screening',
    kicker: 'Published research · Explainable multimodal ML',
    summary:
      'A reliability-aware, explainable AutoML framework that screens for early autism-spectrum indicators from a behavioural questionnaire and an optional facial image — and explains every prediction.',
    status: 'Published research · Research & educational framework, not a clinical diagnostic tool',
    tags: ['Python', 'FastAPI', 'PyTorch', 'scikit-learn', 'TPOT', 'FLAML', 'SHAP', 'MobileNetV2', 'Grad-CAM', 'MTCNN'],
    repo: {
      href: 'https://github.com/Joelrtharakan/AutoML-Based-Screening-of-Autism-Spectrum-Disorder-from-Behavioral-Facial-Data',
      isPublic: true,
    },
    cover: {
      src: '/autoscreenx-concept.jpg',
      alt: 'Conceptual AI artwork for AutoScreenX: two optical filament streams converging into a faceted iris-indigo prism',
      width: 1344,
      height: 756,
    },
    featured: true,
    caseStudy: {
      overview:
        'AutoScreenX estimates the likelihood of autism-spectrum indicators from a 10-question behavioural questionnaire and, optionally, a facial photograph. It returns a probability together with an explanation of what drove it and a reliability estimate for that specific result — built for research and education, with transparency as the core requirement.',
      built: [
        { label: 'Behavioural questionnaire model', text: 'Leakage-free AutoML pipeline (TPOT and FLAML) with SMOTE class balancing and repeated stratified cross-validation.' },
        { label: 'Facial image analysis', text: 'MTCNN face detection, CLAHE normalisation and a transfer-learned MobileNetV2 classifier.' },
        { label: 'Explainability', text: 'SHAP shows which questionnaire items drove a score; Grad-CAM shows where the CNN looked.' },
        { label: 'Multimodal fusion', text: 'A logistic-regression late-fusion model combines both branches, with the questionnaire weighted as the primary signal.' },
        { label: 'FastAPI backend', text: 'Tabular, facial and fused prediction endpoints plus a metrics endpoint, each response carrying a disclaimer.' },
      ],
      completed: [
        'Tabular and facial ML pipelines',
        'Model training and evaluation',
        'SHAP and Grad-CAM explainability',
        'Late-fusion meta-model',
        'FastAPI inference API',
      ],
      techGroups: [
        { label: 'Languages & Backend', items: ['Python', 'FastAPI'] },
        { label: 'Machine Learning & AutoML', items: ['PyTorch', 'scikit-learn', 'TPOT', 'FLAML', 'imbalanced-learn (SMOTE)'] },
        { label: 'Computer Vision', items: ['MobileNetV2', 'OpenCV', 'MTCNN', 'Grad-CAM'] },
        { label: 'Explainable AI & Data', items: ['SHAP', 'Pandas', 'NumPy'] },
      ],
      publication: {
        status: 'Published research',
        details: null, // TODO(confirm): venue, year, authors and DOI / link
      },
      limitations:
        'A research and educational framework — not a clinical diagnostic tool. The public facial dataset has a documented demographic skew and unverified labels, so the facial branch is treated as a biased benchmark rather than a clinical signal.',
    },
  },
  {
    slug: 'smartbill-ai',
    title: 'SmartBill AI',
    kicker: 'Conversational invoice & VAT assistant',
    summary:
      'A Flask application that lets small businesses create, search and report on invoices by talking to a chatbot, backed by SQL Server and a trained TF-IDF intent classifier with date understanding.',
    tags: ['Python', 'Flask', 'SQL Server', 'scikit-learn', 'NLU', 'Tailwind CSS'],
    repo: null, // Repository is private. TODO(confirm): make public (scrub README credentials first) to link it.
    cover: {
      src: '/SmartBillAIInvoiceAnalyticsPlatform.png',
      alt: 'SmartBill AI chatbot answering “show me last 5 invoices” with a list of recent invoices',
      width: 3016,
      height: 1610,
    },
    featured: true,
  },
  {
    slug: 'boredom-breaker',
    title: 'AI-Powered Boredom Breaker',
    kicker: 'Mood-aware student wellbeing system',
    summary:
      'Detects a student’s emotional state with a fine-tuned RoBERTa model and adapts interventions — activities, music, micro-tasks — using contextual-bandit personalisation and semantic memory.',
    tags: ['PyTorch', 'Transformers', 'RoBERTa', 'FastAPI', 'ChromaDB', 'SQLite', 'React'],
    repo: {
      href: 'https://github.com/Joelrtharakan/AI-Powered-Boredom-Breaker-System-Using-Emotion-Detection-and-Personalized-Activity-Generation',
      isPublic: true,
    },
    cover: {
      src: '/boredom-breaker-concept.jpg',
      alt: 'Conceptual AI artwork for AI-Powered Boredom Breaker: iridescent liquid-light ribbon and luminous glass orbital nodes',
      width: 1344,
      height: 756,
    },
    featured: true,
  },

  /* ── Archive ── */
  {
    slug: 'support-chat-bot',
    title: 'AI Support Chat Bot',
    kicker: 'Local LLM · IT support',
    summary:
      'An IT-support assistant that answers questions with Llama 3.2 running locally through Ollama and raises Jira issues through the Jira REST API when a problem needs a ticket.',
    tags: ['Python', 'Flask', 'Ollama', 'Llama 3.2', 'Jira API'],
    repo: { href: 'https://github.com/Joelrtharakan/Support-Chat-Bot', isPublic: true },
    cover: {
      src: '/AIPowered SupportTicketingSystem.jpg',
      alt: 'Support Assistant chat window collecting a user’s details and issue summary',
      width: 1600,
      height: 857,
    },
    featured: false,
  },
  {
    slug: 'email-to-ticket',
    title: 'Email-to-Ticket Automation',
    kicker: 'Workflow automation',
    // TODO(confirm): the public code posts to a generic ticket REST endpoint; the screenshot shows a Jira board.
    summary:
      'Polls a Gmail inbox through the Gmail API (OAuth2), screens attachments with an extension allow-list, file-signature checks and a ClamAV scan, and turns each support email into a ticket.',
    tags: ['Python', 'Gmail API', 'OAuth2', 'ClamAV', 'REST'],
    repo: { href: 'https://github.com/Joelrtharakan/Email-ticket-Project', isPublic: true },
    cover: {
      src: '/AutomatedEmailtoJiraSystem.png',
      alt: 'Jira board populated with tickets created from incoming emails',
      width: 2540,
      height: 1680,
    },
    featured: false,
  },
  {
    slug: 'cyber-threat-analyzer',
    title: 'Cybersecurity Threat Intelligence Analyzer 2.0',
    kicker: 'Big-data analytics · Security',
    summary:
      'Stores and analyses large-scale malicious-URL data in MongoDB, classifies threats with a BERT model, and surfaces patterns through MapReduce aggregations and Plotly dashboards.',
    tags: ['Python', 'MongoDB', 'BERT', 'Flask', 'Plotly'],
    repo: { href: 'https://github.com/Joelrtharakan/Cybersecurity-Threat-Intelligence-Analyzer-2.0', isPublic: true },
    cover: null,
    featured: false,
  },
  {
    slug: 'support-ticket-web',
    title: 'Web-Based Support Ticket System',
    kicker: 'Full-stack web',
    summary:
      'A responsive support-request portal with file uploads, a PHP backend and PostgreSQL storage.',
    tags: ['PHP', 'PostgreSQL', 'JavaScript', 'CSS'],
    repo: { href: 'https://github.com/Joelrtharakan/Support-Ticket-Webpage', isPublic: true },
    cover: {
      src: '/WebBasedSupportTicketSystem.png',
      alt: 'Support ticket submission form',
      width: 3014,
      height: 1642,
    },
    featured: false,
  },
  {
    slug: 'online-learning-hub',
    title: 'Online Learning Hub',
    kicker: 'Full-stack · MERN',
    summary:
      'A MERN-stack learning management system with interactive quizzes, live discussions, certificates and an analytics dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Material UI'],
    repo: null, // Repository is private.
    cover: null,
    featured: false,
  },
  {
    slug: 'focuszone',
    title: 'FocusZone',
    kicker: 'Frontend · Productivity',
    summary:
      'A productivity tracker with task management, completion history, weekly activity charts and streak tracking.',
    tags: ['React', 'Tailwind CSS', 'JavaScript'],
    repo: { href: 'https://github.com/Joelrtharakan/FocusZone', isPublic: true },
    cover: null,
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);

/* ───────────────────────────── Profile ───────────────────────────── */

export const profile = {
  // Based on Joel's original portfolio bio (identity and tone preserved).
  intro:
    'I’m an AI Engineer and full-stack builder pursuing a B.Tech in Artificial Intelligence and Data Science. I architect end-to-end intelligent systems—from training machine learning models and orchestrating LLM agents to engineering scalable backends and intuitive interfaces. Driven by curiosity and precision, I turn complex AI research into fast, reliable products people can actually use.',
  interests: ['Intelligent systems', 'Large language models', 'Computer vision', 'Full-stack engineering'],
  facts: [
    { label: 'Education', value: 'B.Tech, Artificial Intelligence & Data Science' },
    { label: 'University', value: 'Karunya Institute of Technology and Sciences' },
    { label: 'Graduating', value: '2027 (expected)' },
    { label: 'Currently', value: 'AI Engineer Intern, LQMS Software Solutions — Dubai' },
  ],
  portrait: { src: '/profilephoto.jpg', alt: 'Portrait of Joel R Tharakan', width: 2399, height: 3200 },
};

/* ───────────────────────────── Stack ───────────────────────────── */

export type StackCategory =
  | 'AI & Machine Learning'
  | 'LLM Engineering'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Infrastructure'
  | 'Languages & Data';

export interface Tech {
  name: string;
  category: StackCategory;
  /** Project slugs (or 'portfolio') where this technology is verifiably used. */
  usedIn?: string[];
}

export const stackCategories: StackCategory[] = [
  'AI & Machine Learning',
  'LLM Engineering',
  'Frontend',
  'Backend',
  'Databases',
  'Infrastructure',
  'Languages & Data',
];

export const stack: Tech[] = [
  // AI & Machine Learning
  { name: 'Python', category: 'AI & Machine Learning', usedIn: ['autoscreenx', 'smartbill-ai', 'boredom-breaker', 'support-chat-bot'] },
  { name: 'PyTorch', category: 'AI & Machine Learning', usedIn: ['autoscreenx', 'boredom-breaker'] },
  { name: 'TensorFlow', category: 'AI & Machine Learning' },
  { name: 'Hugging Face Transformers', category: 'AI & Machine Learning', usedIn: ['boredom-breaker'] },
  { name: 'Computer Vision', category: 'AI & Machine Learning', usedIn: ['autoscreenx'] },
  { name: 'OpenCV', category: 'AI & Machine Learning', usedIn: ['autoscreenx'] },
  { name: 'PaddleOCR', category: 'AI & Machine Learning' },
  { name: 'scikit-learn', category: 'AI & Machine Learning', usedIn: ['autoscreenx', 'smartbill-ai'] },

  // LLM Engineering
  { name: 'LLaMA', category: 'LLM Engineering', usedIn: ['support-chat-bot'] },
  { name: 'Ollama', category: 'LLM Engineering', usedIn: ['support-chat-bot'] },
  { name: 'LangChain', category: 'LLM Engineering' },
  { name: 'LangGraph', category: 'LLM Engineering' },
  { name: 'Prompt Engineering', category: 'LLM Engineering', usedIn: ['support-chat-bot'] },
  { name: 'Local LLM Deployment', category: 'LLM Engineering', usedIn: ['support-chat-bot'] },

  // Frontend
  { name: 'React', category: 'Frontend', usedIn: ['boredom-breaker', 'focuszone'] },
  { name: 'Next.js', category: 'Frontend', usedIn: ['portfolio'] },
  { name: 'TypeScript', category: 'Frontend', usedIn: ['portfolio'] },
  { name: 'JavaScript', category: 'Frontend', usedIn: ['boredom-breaker', 'focuszone'] },
  { name: 'Tailwind CSS', category: 'Frontend', usedIn: ['smartbill-ai', 'boredom-breaker', 'portfolio'] },
  { name: 'Framer Motion', category: 'Frontend', usedIn: ['boredom-breaker', 'portfolio'] },

  // Backend
  { name: 'FastAPI', category: 'Backend', usedIn: ['autoscreenx', 'boredom-breaker'] },
  { name: 'Flask', category: 'Backend', usedIn: ['smartbill-ai', 'support-chat-bot', 'cyber-threat-analyzer'] },
  { name: 'Node.js', category: 'Backend', usedIn: ['online-learning-hub'] },
  { name: 'REST APIs', category: 'Backend', usedIn: ['autoscreenx', 'boredom-breaker', 'smartbill-ai'] },
  // TODO(confirm): ASP.NET — listed in the brief "where relevant to my experience"; no public evidence yet.

  // Databases
  { name: 'PostgreSQL', category: 'Databases', usedIn: ['support-ticket-web'] },
  { name: 'MongoDB', category: 'Databases', usedIn: ['cyber-threat-analyzer', 'online-learning-hub'] },
  { name: 'SQLite', category: 'Databases', usedIn: ['boredom-breaker'] },
  { name: 'SQL Server', category: 'Databases', usedIn: ['smartbill-ai'] },
  { name: 'ChromaDB', category: 'Databases', usedIn: ['boredom-breaker'] },

  // Infrastructure
  { name: 'Docker', category: 'Infrastructure' },
  { name: 'Git', category: 'Infrastructure' },
  { name: 'GitHub Actions', category: 'Infrastructure' },
  { name: 'Azure', category: 'Infrastructure' },
  { name: 'CI/CD', category: 'Infrastructure' },

  // Languages & Data (kept from the previous portfolio)
  { name: 'Python', category: 'Languages & Data', usedIn: ['autoscreenx', 'smartbill-ai', 'boredom-breaker', 'support-chat-bot'] },
  { name: 'Java', category: 'Languages & Data' },
  { name: 'C', category: 'Languages & Data' },
  { name: 'SQL', category: 'Languages & Data', usedIn: ['smartbill-ai'] },
  { name: 'Dart / Flutter', category: 'Languages & Data' },
  { name: 'Pandas', category: 'Languages & Data', usedIn: ['autoscreenx'] },
  { name: 'NumPy', category: 'Languages & Data', usedIn: ['autoscreenx'] },
];

/* ───────────────────────────── Journey ───────────────────────────── */

export interface Milestone {
  kind: 'work' | 'education';
  title: string;
  org: string;
  location?: string;
  period: string;
  current?: boolean;
  /** `null` = intentionally undisclosed (confidential employer work). */
  description: string | null;
  tech?: string[];
  link?: { href: string; label: string };
}

export const journey: Milestone[] = [
  {
    kind: 'work',
    title: 'AI Engineer Intern',
    org: 'LQMS Software Solutions LLC',
    location: 'Dubai · Onsite',
    period: 'Oct 2026 — Present',
    current: true,
    description:
      'Building next-generation AI solutions with a focus on intelligent agents, LLM orchestration, and autonomous workflow automation. Leveraging cutting-edge technologies such as LangGraph, FastAPI, Azure AI, and advanced LLM architectures to engineer scalable, intelligent, and high-performance AI systems.',
  },
  {
    kind: 'work',
    title: 'Lead Full Stack Developer Intern',
    org: 'ARTnTEQ Business Solution Pvt. Ltd. (ARTnTEQ Digital)',
    location: 'Remote',
    period: 'May 2026 — Sep 2026',
    description:
      'Developed a scalable LMS platform (CWAY Academy) on a full-stack architecture. Designed REST APIs with Node.js, Express.js and PostgreSQL, and built a secure authentication system with JWT and role-based access control.',
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'RBAC'],
    link: { href: 'https://cwayacademy.com/', label: 'cwayacademy.com' },
  },
  {
    kind: 'work',
    title: 'Data Science & Analytics Intern',
    org: 'Innovate',
    location: 'Remote',
    period: 'Summer 2024',
    description:
      'Applied machine learning to a fake-news detection project, covering data preprocessing, model training and evaluation.',
  },
  {
    kind: 'education',
    title: 'B.Tech, Artificial Intelligence & Data Science',
    org: 'Karunya Institute of Technology and Sciences',
    period: '2023 — 2027',
    current: true,
    description: null,
  },
  {
    kind: 'work',
    title: 'Omni Sports Leader',
    org: 'Decathlon Sports India',
    location: 'Bangalore',
    period: 'Apr — Jul 2023',
    description:
      'Managed sales, product displays and customer relations in a fast-paced retail environment.',
  },
  {
    kind: 'education',
    title: 'Pre-University',
    org: 'Presidency PU College, Bangalore',
    period: '2021 — 2023',
    description: null,
  },
];
