export interface ProjectDiagramNode {
  id: string;
  label: string;
  sublabel: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  year: string;
  status: 'GitHub only' | 'Live';
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  mediaPlaceholder: {
    aspectLabel: string;
    caption: string;
    suggestedAsset: string;
  };
  story: {
    problem: string;
    howItWorks: string;
    decisions: string[];
    nextSteps: string;
  };
  diagram: {
    title: string;
    nodes: ProjectDiagramNode[];
  };
}

export const PROFILE = {
  name: 'Mohammad Adnan Idrisi',
  shortName: 'Adnan Idrisi',
  role: 'MERN & Full-Stack Developer',
  locationNote: "B.Tech CSE & AI '26 · AKTU Lucknow · KODR Bootcamp, Bhopal",
  headline: 'Full-stack systems, AI developer tools, and fast backends.',
  bio: 'I build full-stack web applications and AI-assisted developer tooling with TypeScript, React, Node.js, and MongoDB. Solved 400+ LeetCode problems, won HackVerse with NotifyHub, and won Last Server Standing by optimizing Go + SQLite e-commerce APIs to 50K+ requests/sec.',
  photoUrl:
    'https://ik.imagekit.io/AdnanIdrisi/Portfolio%20Website/tr:w-800,f-auto,q-85/WhatsApp%20Image%202026-09-04%20at%206.11.58%20PM.jpeg',
  photoAlt: 'Portrait of Mohammad Adnan Idrisi, Full-Stack Developer',
  resumePath: '/Adnan_Idrisi_Resume.pdf',
  email: 'mohammadadnanfaiz@gmail.com',
  links: {
    github: 'https://github.com/AdnanIdrisi',
    linkedin: 'https://www.linkedin.com/in/adnanidrisi/',
    leetcode: 'https://leetcode.com/u/AdnanIdrisi/',
    x: 'https://x.com/Adnan_Idrisi12',
  },
  compactStack: [
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
    'PostgreSQL',
    'Redis',
    'LangGraph',
    'Docker',
    'AWS',
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'kodr-loveable',
    index: '01',
    title: 'kodr-loveable',
    subtitle: 'AI Agent Coding Sandbox',
    summary:
      'An AI agent coding tool modeled after Lovable, running a planner, coder, and tester loop inside an isolated sandbox.',
    role: 'Creator & Full-Stack Engineer',
    year: '2026',
    status: 'GitHub only',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'LangChain', 'LangGraph', 'Kubernetes'],
    repoUrl: 'https://github.com/AdnanIdrisi/kodr-loveable',
    mediaPlaceholder: {
      aspectLabel: '16:9 · Media Slot 01',
      caption: 'Prompt-to-sandbox workspace showing generated files and live preview.',
      suggestedAsset: 'Drop a 16:9 screen recording (MP4/GIF) or screenshot of the agent loop and preview pane.',
    },
    story: {
      problem:
        'Single-shot code generation breaks down on multi-file apps because the model has no feedback loop to verify whether its output builds or passes checks.',
      howItWorks:
        'A LangGraph state machine orchestrates a planner, coder, and tester loop. Generated files are written into an isolated Kubernetes pod sandbox via a dedicated router server, tested, and iterated on before previewing.',
      decisions: [
        'Separated orchestration (backend) from sandbox routing (router-server + k8s pods) so untrusted generated code never runs in the main API process.',
        'Used LangGraph stateful edges instead of ad-hoc prompt chaining so failed test runs route cleanly back to the coder node.',
        'Added Skaffold + Kubernetes manifests to keep local and cluster sandbox workflows reproducible.',
      ],
      nextSteps:
        'Add streaming terminal logs in the UI and snapshot-based pod warm pools to cut cold-start latency.',
    },
    diagram: {
      title: 'Planner → Coder → Tester Sandbox Loop',
      nodes: [
        { id: 'prompt', label: 'User Prompt', sublabel: 'React Client' },
        { id: 'planner', label: 'Planner Node', sublabel: 'LangGraph' },
        { id: 'coder', label: 'Coder Node', sublabel: 'File Mutations' },
        { id: 'sandbox', label: 'K8s Pod Sandbox', sublabel: 'Router Server' },
        { id: 'tester', label: 'Tester Feedback', sublabel: 'Pass / Retry' },
      ],
    },
  },
  {
    slug: 'repolens',
    index: '02',
    title: 'RepoLens',
    subtitle: 'Code Intelligence Platform',
    summary:
      'Embedding-free code intelligence platform combining Tree-sitter AST dependency graphs and Okapi BM25 ranking with verified Gemini citations.',
    role: 'Architect & Full-Stack Engineer',
    year: '2026',
    status: 'GitHub only',
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'BM25', 'Gemini API'],
    repoUrl: 'https://github.com/AdnanIdrisi/RepoLens',
    mediaPlaceholder: {
      aspectLabel: '16:9 · Media Slot 02',
      caption: 'AST dependency graph and grounded code explanation with source line citations.',
      suggestedAsset: 'Drop a 16:9 screenshot of the repository graph view and cited answer panel.',
    },
    story: {
      problem:
        'Vector-only RAG struggles on codebases because semantic embeddings miss exact symbol names, call chains, and route-to-DAO execution paths.',
      howItWorks:
        'RepoLens parses source files with Tree-sitter to build an AST dependency graph of functions, routes, and DAOs, alongside an Okapi BM25 lexical index that indexes repositories in under 2 seconds without a vector database.',
      decisions: [
        'Replaced vector embeddings with AST graph traversal + Okapi BM25 for deterministic symbol matching and sub-2-second indexing.',
        'Built a domain query expander across 8 architectural categories (Auth, DB, APIs, etc.) to map natural-language questions to concrete code symbols.',
        'Assembled token-budgeted context with line deduplication so Gemini explanations cite verified source lines.',
        'Containerized the monorepo with Docker Compose (background indexing daemons, MongoDB, and React UI).',
      ],
      nextSteps:
        'Add incremental file-watcher re-indexing and exportable architecture diff reports on pull requests.',
    },
    diagram: {
      title: 'Deterministic Static Analysis + Grounded Retrieval',
      nodes: [
        { id: 'ingest', label: 'Repo Ingest', sublabel: '< 2s Indexing' },
        { id: 'ast', label: 'AST + BM25', sublabel: 'No Vector DB' },
        { id: 'expand', label: 'Query Expander', sublabel: '8 Domains' },
        { id: 'context', label: 'Token Budgeter', sublabel: 'Line Dedup' },
        { id: 'gemini', label: 'Cited Answer', sublabel: 'Gemini API' },
      ],
    },
  },
  {
    slug: 'aether',
    index: '03',
    title: 'Aether',
    subtitle: 'Visual Architect & AI Excalidraw Agent',
    summary:
      'Dual-streams written Markdown explanations and live node-by-node Excalidraw architecture diagrams over Server-Sent Events with voice input.',
    role: 'Creator & Full-Stack Engineer',
    year: '2026',
    status: 'GitHub only',
    stack: ['React', 'Node.js', 'Express', 'Gemini API', 'Server-Sent Events', 'Web Speech API'],
    repoUrl: 'https://github.com/AdnanIdrisi/Aether-whiteboard-agent',
    mediaPlaceholder: {
      aspectLabel: '16:9 · Media Slot 03',
      caption: 'Split-screen Markdown explanation alongside live-drawn Excalidraw nodes.',
      suggestedAsset: 'Drop a 16:9 video or screenshot showing a diagram streaming node-by-node.',
    },
    story: {
      problem:
        'Text-only AI explanations force engineers to mentally reconstruct system topology, while static diagram generators feel disconnected from the explanation.',
      howItWorks:
        'A single SSE connection dual-streams Markdown tokens and structured Excalidraw elements so each architectural node appears on the canvas as it is explained. Users can dictate via Web Speech API and toggle Split (40/60), Canvas (30/70), or Text (60/40) layouts.',
      decisions: [
        'Used Server-Sent Events (SSE) over WebSockets for lightweight unidirectional dual-streaming of text and canvas ops.',
        'Added speech-to-text deduplication and an async background Text-to-Speech engine narrating ~100-word summaries.',
        'Built auto-recalibrating viewports across 40/60, 30/70, and 60/40 layout modes so the Excalidraw canvas never clips.',
      ],
      nextSteps:
        'Deploy a hosted demo with rate-limited guest sessions and collaborative multi-user room state.',
    },
    diagram: {
      title: 'Dual-Stream SSE & Voice Pipeline',
      nodes: [
        { id: 'input', label: 'Voice / Text', sublabel: 'Web Speech API' },
        { id: 'api', label: 'Express SSE', sublabel: 'Gemini Stream' },
        { id: 'text', label: 'Markdown Pane', sublabel: 'Token Stream' },
        { id: 'canvas', label: 'Excalidraw', sublabel: 'Node-by-Node' },
        { id: 'tts', label: 'Async TTS', sublabel: '~100w Summary' },
      ],
    },
  },
  {
    slug: 'creator-support-platform',
    index: '04',
    title: 'Creator Support Platform',
    subtitle: 'Creator Tipping & Membership App',
    summary:
      'A buy-me-a-coffee style platform enabling supporters to back creators with Razorpay checkout, JWT auth, and Redis-backed caching.',
    role: 'Full-Stack Engineer',
    year: '2026',
    status: 'GitHub only',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Razorpay', 'JWT'],
    repoUrl: 'https://github.com/AdnanIdrisi/Creator-Support-Platform',
    mediaPlaceholder: {
      aspectLabel: '16:9 · Media Slot 04',
      caption: 'Creator profile page and supporter payment flow.',
      suggestedAsset: 'Drop a 16:9 screenshot of the creator storefront or supporter checkout view.',
    },
    story: {
      problem:
        'Independent creators need a lightweight page to accept one-off support and messages without heavy marketplace fees or complex onboarding.',
      howItWorks:
        'Built with a React frontend and an Express/MongoDB backend. Supporters browse creator pages, send tips via Razorpay orders, and see verified support messages; Redis (ioredis) handles fast caching and session/rate-limit state.',
      decisions: [
        'Integrated Razorpay server-side order creation and signature verification to prevent client-side tampering.',
        'Added Redis (`ioredis`) alongside MongoDB to keep creator profile reads fast and isolate ephemeral state.',
        'Structured auth with HTTP-only JWT cookies and `express-validator` input sanitization.',
      ],
      nextSteps:
        'Deploy the live build, wire Razorpay webhook idempotency keys, and add recurring supporter tiers.',
    },
    diagram: {
      title: 'Creator Support & Verified Checkout Flow',
      nodes: [
        { id: 'client', label: 'Creator Page', sublabel: 'React UI' },
        { id: 'api', label: 'Express API', sublabel: 'JWT + Validator' },
        { id: 'cache', label: 'Redis Cache', sublabel: 'ioredis' },
        { id: 'pay', label: 'Razorpay', sublabel: 'Order + Verify' },
        { id: 'db', label: 'MongoDB', sublabel: 'Supporter Ledger' },
      ],
    },
  },
];
