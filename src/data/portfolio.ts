export interface HeroMetric {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "workflow" | "search" | "sparkles" | "server";
  deliverables: string[];
  tag: string;
}

export interface PipelineNode {
  step: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  date: string;
  badge: string;
  impactHighlight: string;
  impactMetric: string;
  image: string;
  imageAlt: string;
  stack: string[];
  highlights: string[];
  githubUrl: string;
  liveDemoUrl: string;
  caseStudy: {
    problem: string;
    architecture: string;
    impact: string[];
    pipeline: PipelineNode[];
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  projectLabel?: string;
  period: string;
  location: string;
  metrics: { value: string; label: string }[];
  bullets: string[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  platform: string;
}

export interface CompetitionItem {
  title: string;
  achievement: string;
  isHighlight?: boolean;
  venue: string;
  date: string;
}

export interface EducationItem {
  degree: string;
  period: string;
  institution: string;
  score: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  engagement: string;
  initials: string;
}

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
] as const;

export const heroMetrics: HeroMetric[] = [
  { value: "5+", label: "Production AI Systems" },
  { value: "40%", label: "Pipeline Speedup" },
  { value: "SIH Winner", label: "RGUKT Basar · 2025" },
];

export const heroFloatingBadges = [
  { label: "Multi-Agent Systems", sub: "LangGraph · MCP" },
  { label: "Production RAG", sub: "FAISS · Gemini" },
  { label: "Multimodal AI", sub: "Vision · Voice" },
] as const;

export const services: ServiceItem[] = [
  {
    id: "multi-agent",
    title: "Multi-Agent Systems & Automation",
    description:
      "Custom LangGraph, CrewAI, AutoGen, and MCP workflows with structured JSON handoffs and auditable reasoning.",
    icon: "workflow",
    tag: "AGENTIC CORE",
    deliverables: [
      "Bounded agent graphs",
      "Structured JSON schemas",
      "Audit logs & validation gates",
    ],
  },
  {
    id: "rag-search",
    title: "Production RAG & Knowledge Search",
    description:
      "End-to-end semantic search, FAISS/Pinecone vector pipelines, and grounded Q&A over docs, audio, and video.",
    icon: "search",
    tag: "RETRIEVAL",
    deliverables: [
      "Hybrid vector + metadata search",
      "Semantic chunking & memory",
      "Citation-grounded answers",
    ],
  },
  {
    id: "multimodal-ai",
    title: "Multimodal AI Applications",
    description:
      "Vision-language systems (CLIP, BLIP, Gemini Vision, OCR, SDXL) and voice-driven interfaces (Whisper, Groq/Llama).",
    icon: "sparkles",
    tag: "VISION & VOICE",
    deliverables: [
      "OCR & document intelligence",
      "Image-text embedding search",
      "Low-latency voice agents",
    ],
  },
  {
    id: "ai-backends",
    title: "AI Backends & Data Pipelines",
    description:
      "Scalable FastAPI/Django/Node.js APIs, ETL ingestion pipelines, schema optimization, and cloud deployment.",
    icon: "server",
    tag: "PRODUCTION OPS",
    deliverables: [
      "Async ingestion & caching",
      "Normalized SQL / NoSQL schemas",
      "Vercel & Firebase deployment",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "visionsync",
    title: "VisionSync — Agentic Film Pre-Production Platform",
    shortTitle: "VisionSync",
    tagline: "Agentic screenplay-to-storyboard orchestration with cross-scene continuity validation.",
    date: "Jan 2026",
    badge: "Cine AI Hackathon · 6th Place",
    impactHighlight: "100+ consistent storyboard frames",
    impactMetric: "100+ Frames",
    image: "/images/projects/visionsync.png",
    imageAlt: "VisionSync AI film pre-production storyboard and scene intelligence canvas",
    stack: ["React", "TypeScript", "Express", "Firestore", "Gemini Vision", "Stability AI SDXL"],
    highlights: [
      "Architected an agentic screenplay-understanding pipeline (scene analysis, character tracking, visual consistency enforcement).",
      "Built multimodal scene intent extraction (emotion, tone, visual layers).",
      "Designed AI feasibility & risk prediction per scene.",
      "Integrated vision-based validation maintaining character continuity across 100+ storyboard frames.",
    ],
    githubUrl: "https://github.com/SaiManjith07",
    liveDemoUrl: "#demo",
    caseStudy: {
      problem:
        "Film pre-production teams spend weeks translating screenplays into coherent storyboards. Existing generative image tools treat every prompt in isolation, breaking character appearance, lighting tone, and scene continuity while giving zero feedback on production feasibility or budget risk.",
      architecture:
        "Designed a multi-stage agentic pipeline powered by Gemini Vision and Express/Firestore. Incoming scripts are segmented into structured scenes where specialized agents extract emotional tone, character state, camera cues, and risk scores. Stability AI SDXL generates frames conditioned on locked character descriptors, followed by a vision-based continuity validator that flags drift before committing frames to the storyboard canvas.",
      impact: [
        "Maintained visual and character continuity across 100+ generated storyboard frames.",
        "Automated multimodal scene intent extraction covering emotion, tone, and visual layering.",
        "Added per-scene AI feasibility and risk prediction directly inside the planning canvas.",
        "Earned 6th Place at the Cine AI Hackathon — Lorven AI (T-Works, Hyderabad, Jan 2026).",
      ],
      pipeline: [
        { step: "01", label: "Script Parser", detail: "Scene breakdown & entity tracking" },
        { step: "02", label: "Intent Agent", detail: "Emotion, tone & visual layer JSON" },
        { step: "03", label: "SDXL Synthesis", detail: "Character-locked frame generation" },
        { step: "04", label: "Vision Critic", detail: "Continuity & risk validation loop" },
      ],
    },
  },
  {
    id: "taxsetu",
    title: "TaxSetu — Multi-Agent GST Compliance System",
    shortTitle: "TaxSetu",
    tagline: "Auditable multi-agent GST compliance, OCR ingestion, and ITC reconciliation for MSMEs.",
    date: "Feb 2026",
    badge: "Build For India · KSUM",
    impactHighlight: "Auditable JSON reasoning & anomaly detection",
    impactMetric: "Multi-Agent",
    image: "/images/projects/taxsetu.png",
    imageAlt: "TaxSetu multi-agent GST compliance and invoice audit dashboard aesthetic",
    stack: ["React", "Vite", "Tailwind CSS", "Firebase", "Gemini API", "Node.js", "Cloud Functions"],
    highlights: [
      "Multi-agent architecture for OCR ingestion, tax computation, compliance validation, and anomaly detection across MSME workflows.",
      "Structured JSON reasoning outputs (decision logic, confidence scores, validation flags) for auditability.",
      "Multimodal ingestion (scanned invoices, CSV/Excel) with automated GSTIN validation and AI-driven ITC reconciliation & duplicate detection.",
    ],
    githubUrl: "https://github.com/SaiManjith07",
    liveDemoUrl: "#demo",
    caseStudy: {
      problem:
        "Indian MSMEs process invoices across scanned PDFs, photos, CSVs, and Excel sheets. Manual GST filing, GSTIN verification, and Input Tax Credit (ITC) reconciliation routinely miss duplicates and formatting errors, leading to compliance penalties and audit delays.",
      architecture:
        "Engineered a bounded multi-agent workflow orchestrated on Node.js Cloud Functions, Firebase, and the Gemini API. Dedicated agents handle multimodal OCR ingestion, tax computation, GSTIN validation, ITC reconciliation, and anomaly detection. Every handoff enforces strict structured JSON reasoning containing decision logic, confidence scores, and validation flags so accountants can inspect why every line item passed or flagged.",
      impact: [
        "Unified scanned invoice, CSV, and Excel ingestion into a single automated compliance pipeline.",
        "Eliminated opaque AI decisions by emitting auditable JSON logic, confidence scores, and flags.",
        "Automated GSTIN validation, duplicate invoice detection, and AI-driven ITC reconciliation.",
        "Built the architectural blueprint now being abstracted into an open-source Agentic AI Framework.",
      ],
      pipeline: [
        { step: "01", label: "Multimodal OCR", detail: "Invoices, CSV & Excel parsing" },
        { step: "02", label: "Tax Engine", detail: "GSTIN check & slab computation" },
        { step: "03", label: "Reconcile Agent", detail: "ITC matching & duplicate check" },
        { step: "04", label: "Audit Output", detail: "Structured JSON + confidence flags" },
      ],
    },
  },
  {
    id: "nina",
    title: "Nina — AI Voice Navigation System",
    shortTitle: "Nina",
    tagline: "Hybrid deterministic + LLM voice agent SDK for multi-tenant web applications.",
    date: "2025",
    badge: "SaaS Architecture · TypeScript SDK",
    impactHighlight: "Deterministic fast-path + multi-tenant RLS",
    impactMetric: "Voice SDK",
    image: "/images/projects/nina.png",
    imageAlt: "Nina voice-wave AI web navigation interface with luminous cyan audio waveform",
    stack: ["TypeScript SDK", "FastAPI", "Groq API (Llama 3.1)", "Supabase"],
    highlights: [
      "Natural language voice navigation across web apps.",
      "Intent recognition and multi-step command execution with contextual memory.",
      "Hybrid deterministic fast-path + LLM reasoning pipeline.",
      "Multi-tenant SaaS architecture with SHA-256 API key hashing, Row Level Security, and real-time usage dashboard.",
    ],
    githubUrl: "https://github.com/SaiManjith07",
    liveDemoUrl: "#demo",
    caseStudy: {
      problem:
        "Modern SaaS web apps bury workflows behind deep menus and filters. Pure LLM voice assistants feel sluggish and unpredictable on simple navigation commands, while lacking enterprise multi-tenant key isolation and usage visibility.",
      architecture:
        "Built an embeddable TypeScript SDK paired with a FastAPI backend powered by Groq API (Llama 3.1) and Supabase. Simple commands route through a deterministic fast-path matcher for near-instant UI execution; complex multi-step requests escalate to the LLM reasoning layer with contextual memory. Tenant isolation uses SHA-256 hashed API keys, Postgres Row Level Security, and real-time usage metering.",
      impact: [
        "Enabled natural language, multi-step voice navigation directly inside client web applications.",
        "Balanced speed and intelligence using a hybrid deterministic fast-path + Llama 3.1 pipeline.",
        "Hardened multi-tenant SaaS security with SHA-256 API key hashing and Supabase Row Level Security.",
        "Shipped real-time telemetry and usage dashboarding for API tenant monitoring.",
      ],
      pipeline: [
        { step: "01", label: "Voice Capture", detail: "TypeScript SDK streaming input" },
        { step: "02", label: "Fast-Path Router", detail: "Deterministic command match" },
        { step: "03", label: "Groq Llama 3.1", detail: "Multi-step intent + memory" },
        { step: "04", label: "Secure Exec", detail: "RLS-isolated DOM actions & logs" },
      ],
    },
  },
  {
    id: "podnotes",
    title: "PodNotes — Multimodal Knowledge Extraction Platform",
    shortTitle: "PodNotes",
    tagline: "End-to-end video RAG turning long-form YouTube talks into searchable knowledge artifacts.",
    date: "2025",
    badge: "Video RAG · Knowledge Engine",
    impactHighlight: "Faster-Whisper + FAISS grounded Q&A",
    impactMetric: "Video RAG",
    image: "/images/projects/podnotes.png",
    imageAlt: "PodNotes multimodal video-to-knowledge graph and semantic search visual",
    stack: [
      "FastAPI",
      "Faster-Whisper",
      "LangChain",
      "Google Gemini",
      "FAISS",
      "React",
      "TypeScript",
      "Firebase",
    ],
    highlights: [
      "End-to-end RAG pipeline turning long-form YouTube videos into searchable knowledge artifacts.",
      "Faster-Whisper transcription + semantic chunking + FAISS retrieval for grounded Q&A.",
      "Conversational interface with context memory and Gemini topic segmentation for structured study notes.",
    ],
    githubUrl: "https://github.com/SaiManjith07",
    liveDemoUrl: "#demo",
    caseStudy: {
      problem:
        "Hours of dense technical lectures and podcasts on YouTube are locked inside unsearchable audio streams. Scrubbing timelines to locate concepts, summarize chapters, or verify details wastes tremendous study and research time.",
      architecture:
        "Built a FastAPI + React/TypeScript pipeline that transcribes long-form videos via Faster-Whisper, segments transcripts semantically with LangChain, indexes dense embeddings into FAISS, and runs grounded Q&A with conversational memory. Google Gemini performs topic segmentation to generate structured study notes persisted per user in Firebase.",
      impact: [
        "Transformed multi-hour video streams into indexed, citation-grounded knowledge artifacts.",
        "Combined Faster-Whisper transcription with semantic chunking and FAISS similarity search.",
        "Delivered structured, topic-segmented study notes and context-aware conversational Q&A.",
      ],
      pipeline: [
        { step: "01", label: "Transcription", detail: "Faster-Whisper audio-to-text" },
        { step: "02", label: "Chunk & Index", detail: "Semantic splits + FAISS store" },
        { step: "03", label: "Gemini Topics", detail: "Structured study note synthesis" },
        { step: "04", label: "Grounded Q&A", detail: "Context memory + LangChain RAG" },
      ],
    },
  },
  {
    id: "photo-gallery",
    title: "AI Semantic Photo Gallery — Multimodal Retrieval System",
    shortTitle: "Semantic Gallery",
    tagline: "Multi-signal CLIP, BLIP, and OCR image retrieval across 1,000+ indexed photos.",
    date: "2025",
    badge: "Multimodal Search · ~40% Faster Indexing",
    impactHighlight: "1,000+ images · ~40% faster batch indexing",
    impactMetric: "1,000+ Images",
    image: "/images/projects/photo-gallery.png",
    imageAlt: "AI Semantic Photo Gallery visual-embedding image cluster and retrieval grid",
    stack: ["Python", "FastAPI", "CLIP", "BLIP", "EasyOCR", "FAISS", "Pillow", "NumPy"],
    highlights: [
      "Semantic image search indexing 1,000+ images using CLIP embeddings, BLIP captions, and EasyOCR.",
      "Hybrid multi-signal retrieval (visual + OCR + metadata).",
      "LLM-based contextual grouping and auto-tagging.",
      "Optimized async ingestion cutting batch indexing time by ~40%.",
    ],
    githubUrl: "https://github.com/SaiManjith07",
    liveDemoUrl: "#demo",
    caseStudy: {
      problem:
        "Keyword search fails on personal and enterprise photo archives where filenames are meaningless and critical context lives inside scenes, objects, screenshots, or embedded text.",
      architecture:
        "Architected an async FastAPI ingestion engine combining CLIP visual embeddings, BLIP natural-language captioning, and EasyOCR text extraction indexed in FAISS. Queries fuse visual similarity, OCR matches, and metadata signals before an LLM layer provides contextual grouping and auto-tagging.",
      impact: [
        "Indexed 1,000+ diverse images for sub-second natural-language semantic retrieval.",
        "Fused visual embeddings, BLIP captions, EasyOCR text, and metadata for higher recall.",
        "Cut batch ingestion latency by ~40% via optimized asynchronous processing.",
        "Automated library organization with LLM-driven contextual grouping and tagging.",
      ],
      pipeline: [
        { step: "01", label: "Async Ingest", detail: "Pillow/NumPy batch pre-process" },
        { step: "02", label: "Multi-Signal", detail: "CLIP + BLIP + EasyOCR extract" },
        { step: "03", label: "FAISS Fusion", detail: "Visual + OCR + metadata index" },
        { step: "04", label: "LLM Grouping", detail: "Contextual clusters & auto-tags" },
      ],
    },
  },
];

export const currentlyBuilding = {
  eyebrow: "Currently Building · Open-Source Target",
  title: "Agentic AI Framework",
  description:
    "Generalized orchestration layer with workflow registry, bounded agents, and structured handoffs; abstracted from TaxSetu. Exploring LangGraph, CrewAI, AutoGen, MCP, SLM fine-tuning, Vision-Language Models, and distributed system design.",
  pillars: [
    "Workflow Registry",
    "Bounded Agents",
    "Structured JSON Handoffs",
    "MCP Tooling",
  ],
  exploring: [
    "LangGraph",
    "CrewAI",
    "AutoGen",
    "MCP",
    "SLM Fine-tuning",
    "Vision-Language Models",
    "Distributed Systems",
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: "microsoft-elevate",
    role: "AI & Data Pipeline Intern",
    company: "Microsoft Elevate",
    period: "Dec 2025 – Jan 2026",
    location: "Remote",
    metrics: [
      { value: "40%", label: "Lower latency" },
      { value: "~35%", label: "Less manual exploration" },
      { value: "5+", label: "Analytics workflows" },
    ],
    bullets: [
      "Built end-to-end ingestion and transformation pipelines across structured/semi-structured healthcare datasets supporting 5+ analytics workflows.",
      "Preprocessed and engineered features across 10+ dataset variants for ML and semantic analysis readiness.",
      "Designed an embedding-based semantic analytics layer reducing manual data exploration by ~35%.",
      "Optimized query execution and batch transformations, cutting pipeline latency by 40% across 3+ reporting teams.",
    ],
    stack: ["Python", "ETL Pipelines", "Embeddings", "Feature Engineering", "SQL"],
  },
  {
    id: "infosys-springboard",
    role: "Python Full Stack Intern",
    company: "Infosys Springboard",
    projectLabel: "Compario Pro",
    period: "Nov 2025 – Jan 2026",
    location: "Remote",
    metrics: [
      { value: "20+", label: "REST API endpoints" },
      { value: "8-Table", label: "Normalized schema" },
      { value: "~30%", label: "Less manual effort" },
    ],
    bullets: [
      "Developed an AI-assisted price comparison platform integrating multimodal inputs (text, image, URL) for real-time product normalization.",
      "Built a Django REST Framework backend with 20+ API endpoints across an 8-table normalized schema.",
      "Integrated OCR + image understanding vision pipelines and parallel scraping with DB-backed caching, reducing manual effort by ~30%.",
    ],
    stack: ["Django REST Framework", "Python", "OCR", "Vision Pipelines", "SQL"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "agentic-ai",
    label: "Agentic AI",
    summary: "Orchestration graphs, tool protocols, and auditable retrieval memory.",
    skills: [
      "Multi-Agent Orchestration",
      "RAG Pipelines",
      "LangChain",
      "LangGraph",
      "CrewAI",
      "AutoGen",
      "MCP",
      "Structured JSON Workflows",
      "Retrieval Memory Systems",
      "FAISS",
      "Pinecone",
    ],
  },
  {
    id: "multimodal-ai",
    label: "Multimodal AI",
    summary: "Cross-modal vision, OCR, generative image, and speech interfaces.",
    skills: [
      "Vision-Language Models",
      "CLIP",
      "BLIP",
      "EasyOCR",
      "Tesseract OCR",
      "Stability AI SDXL",
      "Multimodal Embeddings",
      "Image + Text Retrieval",
      "Whisper",
    ],
  },
  {
    id: "ml-nlp",
    label: "ML & NLP",
    summary: "Supervised learning, sequence modeling, LLM reasoning, and evaluation.",
    skills: [
      "TensorFlow",
      "Scikit-learn",
      "BiLSTM",
      "Llama 3.1",
      "Semantic Similarity",
      "Text Summarization",
      "Model Evaluation (MAE, RMSE, Accuracy)",
      "SLM Fine-tuning",
      "RL Concepts",
    ],
  },
  {
    id: "data-science",
    label: "Data Science & Engineering",
    summary: "Feature pipelines, exploratory modeling, analytics, and database tuning.",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Feature Engineering",
      "EDA",
      "Statistical Analysis",
      "KPI Design",
      "ETL Pipelines",
      "SQL",
      "Schema Design",
      "Query Optimization",
    ],
  },
  {
    id: "backend-db",
    label: "Backend & Databases",
    summary: "Production API layers, auth, relational schemas, and serverless stores.",
    skills: [
      "FastAPI",
      "Django",
      "Flask",
      "Node.js",
      "REST APIs",
      "JWT Auth",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firestore",
      "Supabase",
    ],
  },
  {
    id: "languages-devops",
    label: "Languages & DevOps",
    summary: "Core languages, version control, containers, and cloud deployment.",
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Java",
      "Git",
      "Docker",
      "Vercel",
      "Firebase",
      "Linux",
      "Jupyter Notebook",
      "Kaggle",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "IBM RAG & Agentic AI Professional Certificate",
    issuer: "IBM",
    platform: "Coursera",
  },
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI",
    platform: "Coursera",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    platform: "Coursera",
  },
];

export const competitions: CompetitionItem[] = [
  {
    title: "Smart India Hackathon (Internal)",
    achievement: "Winner",
    isHighlight: true,
    venue: "RGUKT Basar",
    date: "2025",
  },
  {
    title: "Cine AI Hackathon — Lorven AI",
    achievement: "6th Place",
    isHighlight: true,
    venue: "T-Works, Hyderabad",
    date: "Jan 2026",
  },
  {
    title: "Build For India — KSUM Kerala",
    achievement: "Participant",
    venue: "KSUM, Kochi",
    date: "Feb 2026",
  },
  {
    title: "TuteDude Hackathon",
    achievement: "Participant",
    venue: "Online",
    date: "2025",
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    period: "2023 – 2027",
    institution: "Rajiv Gandhi University of Knowledge Technologies (RGUKT), Basar",
    score: "2nd Year CGPA: 8.68",
  },
  {
    degree: "Pre-University Course (Computer Science)",
    period: "2021 – 2023",
    institution: "RGUKT Basar",
    score: "CGPA: 9.18",
  },
];

// DUMMY TEST DATA — Replace with verified client testimonials when ready.
export const testimonials: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Manjith turned our fragile prompt chain into a bounded multi-agent workflow with structured JSON audit logs in under three weeks. It passed our internal QA review on the first run.",
    author: "Rohan Deshmukh",
    role: "Founder & CEO",
    company: "LedgerPulse AI",
    engagement: "Multi-Agent Automation",
    initials: "RD",
  },
  {
    id: "t-2",
    quote:
      "Our engineering team needed grounded RAG search across hours of recorded customer calls and PDFs. He shipped the Faster-Whisper + FAISS pipeline cleanly with FastAPI docs our devs loved.",
    author: "Elena Vance",
    role: "VP of Product",
    company: "SignalStack Labs",
    engagement: "Production RAG Pipeline",
    initials: "EV",
  },
  {
    id: "t-3",
    quote:
      "Rare mix of ML intuition and full-stack execution. From OCR preprocessing to optimizing database queries, he cut our batch indexing time dramatically and communicated clearly every step.",
    author: "Karthik Nair",
    role: "Head of Engineering",
    company: "VisionCart Commerce",
    engagement: "Multimodal AI MVP",
    initials: "KN",
  },
];

export const inquiryProjectTypes = [
  "Multi-Agent System",
  "RAG / Search",
  "Multimodal App",
  "Full-Stack AI MVP",
  "Consulting",
] as const;

// DUMMY TEST DATA — Adjust pricing tiers to match your consulting rates.
export const inquiryBudgetRanges = [
  "$1,500 – $3,500",
  "$3,500 – $7,500",
  "$7,500 – $15,000",
  "$15,000+ / Retainer",
] as const;
