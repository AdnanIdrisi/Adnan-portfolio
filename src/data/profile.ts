export interface SkillGroup {
  category: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  detail: string;
}

export interface AchievementItem {
  label: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  wordmark: 'Adnan',
  name: 'Mohammad Adnan Idrisi',
  shortName: 'Adnan Idrisi',
  positioning: 'Full Stack Developer | Software Engineer',
  headline: 'Building thoughtful software, from complex backend systems to intuitive digital experiences.',
  heroIntro:
    'MERN & TypeScript engineer focused on AI developer tooling, static code analysis, and high-throughput APIs. B.Tech CSE & AI graduate from AKTU Lucknow.',
  aboutLead:
    'I enjoy working at the boundary where backend architecture meets clean, responsive interfaces—whether that means orchestrating multi-step LangGraph agents inside Kubernetes pods or tuning database queries for throughput.',
  aboutBody:
    'My recent work centers on developer tools and real-time web systems: an embedding-free AST + BM25 code intelligence engine, a dual-stream Excalidraw AI whiteboard agent, and sandboxed code generation. Outside of product engineering, I have solved 400+ algorithmic problems on LeetCode.',
  resumePath: '/Adnan_Idrisi_Resume.pdf',
  email: 'mohammadadnanfaiz@gmail.com',
  links: {
    github: 'https://github.com/AdnanIdrisi',
    linkedin: 'https://www.linkedin.com/in/adnanidrisi/',
    leetcode: 'https://leetcode.com/u/AdnanIdrisi/',
    x: 'https://x.com/Adnan_Idrisi12',
  },
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend Engineering',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'React Router', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend Engineering',
    items: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'Server-Sent Events', 'Microservices', 'JWT & OAuth', 'Razorpay', 'Go (APIs)'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'Redis', 'SQLite'],
  },
  {
    category: 'DevOps and Cloud',
    items: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'GitHub Actions', 'CI/CD', 'Git & GitHub'],
  },
  {
    category: 'AI and Development Tools',
    items: ['LangChain', 'LangGraph', 'RAG', 'MCP', 'Gemini API', 'Tree-sitter AST', 'Vitest', 'Postman', 'Figma'],
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    period: 'July 2026 — Present',
    title: 'Full Stack Developer Bootcamp',
    organization: 'KODR Bootcamp · Bhopal, Madhya Pradesh',
    detail: 'Intensive full-stack engineering focused on production MERN systems, agentic tooling, and cloud-native workflows.',
  },
  {
    period: 'July 2025 — August 2025',
    title: 'Cloud Computing & AWS Hands-on Training',
    organization: 'On-campus Training · Lucknow, Uttar Pradesh',
    detail: 'Practical training in AWS core infrastructure, compute, storage, and deployment workflows.',
  },
  {
    period: 'Aug 2022 — Jun 2026',
    title: 'B.Tech in Computer Science Engineering & AI',
    organization: 'Dr. A.P.J. Abdul Kalam Technical University, Lucknow',
    detail: 'Honors Degree in Cyber Security · CGPA: 8.1.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    label: 'Hackathon · 1st Place',
    title: 'HackVerse Winner — NotifyHub',
    detail:
      'Won HackVerse (by KODR Bootcamp & Sheryians Coding School) for Problem Statement 04: "Managing Notifications Across Web Applications".',
  },
  {
    label: 'Performance · 50K+ req/sec',
    title: 'Last Server Standing Winner',
    detail:
      'Built and optimized e-commerce APIs using Go and SQLite, reaching 50K+ requests/second through query and runtime optimization.',
  },
  {
    label: 'Algorithms · 400+ Solved',
    title: 'LeetCode Problem Solving',
    detail:
      'Solved 400+ problems across arrays, strings, recursion, dynamic programming, graphs, and trees.',
  },
];
