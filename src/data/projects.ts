export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  technicalHighlight: string;
  year: string;
  role: string;
  repoUrl: string;
  demoUrl?: string;
  stack: string[];
  screenshotNote: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  architectureDetails: string[];
  engineeringDecisions: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'kodr-loveable',
    index: '01',
    title: 'Kodr Loveable',
    tagline: 'AI Agent Coding Sandbox',
    summary:
      'A full-stack AI coding agent platform modeled after Lovable that orchestrates multi-step file planning, editing, and testing inside isolated Kubernetes preview pods.',
    technicalHighlight: 'LangGraph tool-calling loop + Kubernetes pod router with Zod-validated filesystem tools',
    year: '2026',
    role: 'Full Stack Developer',
    repoUrl: 'https://github.com/AdnanIdrisi/kodr-loveable',
    stack: [
      'React 19',
      'Tailwind CSS v4',
      'Redux Toolkit',
      'Express 5',
      'LangChain',
      'LangGraph',
      'Kubernetes',
      'MongoDB',
      'Zod',
    ],
    screenshotNote: 'Media slot ready for a 16:9 screenshot or recording of the prompt-to-sandbox preview workspace.',
    overview:
      'Kodr Loveable separates an AI orchestration backend from isolated Kubernetes preview pods so an LLM agent can inspect, write, and verify multi-file web applications without running untrusted code on the main API server.',
    problem:
      'Single-shot code generation fails on real multi-file projects because the model cannot read existing files first, verify builds, or recover from errors.',
    solution:
      'A LangGraph state machine drives a planner → coder → tester loop backed by seven filesystem tools (`list_files`, `read_file`, `create_file`, `update_file`, `write_files`, `delete_file`, `delete_files`) that communicate with a pod-side HTTP server through a dedicated router.',
    features: [
      'Seven structured LangChain filesystem tools sharing Axios transport with 10s timeouts and cancellation.',
      'Zod path validation blocking absolute paths, directory traversal, and writes into `.git`, `.next`, or `node_modules`.',
      'Kubernetes pod isolation (`pods/server`, `pods/sync-container`, `router-server`, and `skaffold.yml`).',
      'React 19 + Redux Toolkit + React Router 7 workspace interface.',
    ],
    architectureDetails: [
      'Monorepo split across `frontend/`, `backend/`, `router-server/`, `pods/`, and `k8s/` manifests.',
      'Backend binds filesystem tools to the chat model via LangGraph so tool results feed back into subsequent reasoning steps.',
      'Bearer-token-authenticated HTTP calls route file mutations from the backend into the target preview pod.',
    ],
    engineeringDecisions: [
      'Instructed the agent to read existing files before editing and batch related writes to reduce round-trips.',
      'Verified filesystem tool behavior with 18 unit tests covering HTTP methods, bearer-token forwarding, batch writes, and validation errors.',
    ],
  },
  {
    slug: 'repolens',
    index: '02',
    title: 'RepoLens',
    tagline: 'AI-Powered Code Intelligence Platform',
    summary:
      'Embedding-free code intelligence platform combining Tree-sitter AST dependency graphs and Okapi BM25 ranking with verified Gemini source citations.',
    technicalHighlight: 'Sub-2-second repository indexing without a vector database via AST + Okapi BM25',
    year: '2026',
    role: 'Architect & Full Stack Developer',
    repoUrl: 'https://github.com/AdnanIdrisi/repolens',
    stack: [
      'TypeScript',
      'React 18',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Docker Compose',
      'Okapi BM25',
      'Gemini API',
      'Vitest',
    ],
    screenshotNote: 'Media slot ready for a 16:9 screenshot of the AST dependency graph and grounded citation view.',
    overview:
      'RepoLens helps engineers understand unfamiliar codebases, trace request lifecycles, and assess change blast radius using deterministic static analysis paired with grounded AI explanations.',
    problem:
      'Vector-only code RAG misses exact symbol names, function-to-DAO call chains, and execution flows—leading to ungrounded guesses.',
    solution:
      'Built on the principle "Deterministic Static Analysis First, AI Reasoning Second": Tree-sitter AST parsing extracts structural relationships while Okapi BM25 indexes repositories in under 2 seconds with zero vector database overhead.',
    features: [
      'Embedding-free retrieval engine combining Tree-sitter AST parsing and Okapi BM25 lexical ranking (<2s indexing).',
      'AST dependency graph mapping functions, routes, and DAOs for multi-hop execution flow tracing.',
      'Domain query expander across 8 architectural categories (Auth, DB, APIs, etc.) mapping natural language to code symbols.',
      'Token-budgeted context assembler with line deduplication for Gemini explanations with verified source line citations.',
    ],
    architectureDetails: [
      'TypeScript monorepo (`apps/api`, `apps/web`, `packages/code-analyzer`, `packages/graph-engine`, `packages/retrieval`, `packages/shared`, `workers/indexing-worker`).',
      'Containerized with Docker Compose coordinating background indexing daemons, MongoDB, and the React web client.',
      'Backed by documented architecture, API, and security specs in `docs/`.',
    ],
    engineeringDecisions: [
      'Chose AST graph traversal + Okapi BM25 over vector embeddings to eliminate embedding latency and preserve exact symbol fidelity.',
      'Added line-level deduplication inside the token budgeter so every AI claim maps to verified file paths and line ranges.',
    ],
  },
  {
    slug: 'aether-whiteboard-agent',
    index: '03',
    title: 'Aether Whiteboard Agent',
    tagline: 'Visual Architect & AI Excalidraw Agent',
    summary:
      'An AI visual architecture assistant that dual-streams written Markdown explanations and live node-by-node Excalidraw diagrams over Server-Sent Events.',
    technicalHighlight: 'Dual-stream SSE (Markdown + Excalidraw nodes) with Web Speech dictation & async TTS',
    year: '2026',
    role: 'Full Stack Developer',
    repoUrl: 'https://github.com/AdnanIdrisi/aether-whiteboard-agent',
    stack: [
      'React 18',
      'Excalidraw',
      'Node.js',
      'Express 5',
      'Gemini API',
      'Server-Sent Events',
      'Web Speech API',
      'Kokoro TTS',
    ],
    screenshotNote: 'Media slot ready for a 16:9 screenshot or video of the split Markdown + live Excalidraw canvas.',
    overview:
      'Aether pairs technical prose with live architectural sketching. When a user types or speaks a question, the assistant streams its Markdown explanation while drawing Excalidraw shapes node by node.',
    problem:
      'Text-only explanations force developers to mentally reconstruct system topology, while static diagram generators feel disconnected from the narrative.',
    solution:
      'A single Server-Sent Events stream delivers both Markdown tokens and structured Excalidraw elements simultaneously, backed by voice dictation and responsive viewport modes.',
    features: [
      'Dual-stream SSE architecture rendering Markdown explanations and Excalidraw nodes in real time.',
      'Web Speech API voice dictation with deduplication and async background Text-to-Speech (~100-word summaries via `kokoro-js`).',
      'Multi-mode workspace toggles (Split 40/60, Canvas 30/70, Text 60/40) with auto-recalibrating viewports.',
      'Interactive `@excalidraw/excalidraw` canvas supporting pan, zoom, drag, edit, and PNG/SVG export.',
    ],
    architectureDetails: [
      'Cleanly separated `frontend/` (Vite + React 18) and `backend/` (Express 5 + `@google/genai`) directories.',
      'Auto-centered text alignment inside rectangles, diamonds, ellipses, and cylinders.',
      'Supports `.env` or runtime UI configuration for `GEMINI_API_KEY`.',
    ],
    engineeringDecisions: [
      'Selected Server-Sent Events over WebSockets for lightweight unidirectional streaming of text and canvas ops.',
      'Built viewport auto-recalibration when switching between 40/60, 30/70, and 60/40 layouts so diagrams stay centered.',
    ],
  },
  {
    slug: 'creator-support-platform',
    index: '04',
    title: 'Creator Support Platform',
    tagline: 'Creator Tipping & Supporter Platform',
    summary:
      'A buy-me-a-coffee style full-stack platform enabling supporters to back creators through Razorpay checkout, JWT authentication, and Redis caching.',
    technicalHighlight: 'Razorpay order verification, ioredis caching, and Recharts creator analytics',
    year: '2026',
    role: 'Full Stack Developer',
    repoUrl: 'https://github.com/AdnanIdrisi/creator-support-platform',
    stack: [
      'React 19',
      'Redux Toolkit',
      'React Router 7',
      'Recharts',
      'Express 5',
      'MongoDB',
      'Redis (ioredis)',
      'Razorpay',
      'JWT',
    ],
    screenshotNote: 'Media slot ready for a 16:9 screenshot of the creator profile page and supporter checkout flow.',
    overview:
      'Creator Support Platform gives independent creators a dedicated page to receive direct financial support and messages from their audience, paired with a creator dashboard.',
    problem:
      'Independent creators need a straightforward way to accept one-off support and track contributions without bloated marketplace overhead.',
    solution:
      'A React 19 + Redux Toolkit frontend paired with an Express 5 / Mongoose backend, Razorpay payment integration, and `ioredis` caching.',
    features: [
      'Creator public support pages and supporter checkout powered by Razorpay.',
      'Creator analytics visualizations built with Recharts.',
      'HTTP-only cookie JWT authentication and `express-validator` request validation.',
      'Redis (`ioredis`) layer alongside MongoDB (`mongoose`) for fast reads.',
    ],
    architectureDetails: [
      'Separated `frontend/` (React 19, Vite, Redux Toolkit, Axios) and `backend/` (Express 5, Mongoose 9, `ioredis`, Razorpay SDK).',
      'Accompanied by a Software Requirements Specification (`buy-me-a-coffee-srs.html`) in the repository.',
    ],
    engineeringDecisions: [
      'Handled Razorpay order creation and verification server-side to protect payment integrity.',
      'Paired MongoDB persistence with `ioredis` to keep creator profile lookups responsive.',
    ],
  },
];
