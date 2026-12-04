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
  positioning: 'Full Stack Developer',
  headline: 'Thoughtful software, from backend systems to crisp interfaces.',
  heroIntro:
    'MERN & TypeScript engineer building AI developer tools, static code intelligence, and high-throughput APIs.',
  aboutLead:
    'I build at the intersection of backend architecture and clean UI—orchestrating LangGraph agents in Kubernetes pods, indexing codebases with AST + BM25, and tuning APIs for throughput.',
  aboutBody:
    'B.Tech CSE & AI graduate (AKTU, 8.1 CGPA) with 400+ LeetCode problems solved and two hackathon wins.',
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
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS'],
  },
  {
    category: 'Backend Engineering',
    items: ['Node.js', 'Express', 'REST APIs', 'WebSockets', 'SSE', 'JWT & OAuth', 'Razorpay', 'Go'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'Redis', 'SQLite'],
  },
  {
    category: 'DevOps and Cloud',
    items: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'GitHub Actions', 'CI/CD'],
  },
  {
    category: 'AI and Development Tools',
    items: ['LangChain', 'LangGraph', 'RAG', 'MCP', 'Gemini API', 'Tree-sitter AST', 'Vitest'],
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    period: 'Jul 2026 — Present',
    title: 'Full Stack Developer Bootcamp',
    organization: 'KODR Bootcamp · Bhopal',
    detail: 'Production MERN systems, agentic tooling, and cloud-native workflows.',
  },
  {
    period: 'Jul — Aug 2025',
    title: 'Cloud Computing & AWS Training',
    organization: 'On-campus Training · Lucknow',
    detail: 'Hands-on AWS compute, storage, and deployment architecture.',
  },
  {
    period: '2022 — 2026',
    title: 'B.Tech CSE & AI (Honors in Cyber Security)',
    organization: 'AKTU Lucknow',
    detail: 'CGPA: 8.1',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    label: '1st Place · Hackathon',
    title: 'HackVerse — NotifyHub',
    detail: 'Won Problem Statement 04 ("Managing Notifications Across Web Applications") by KODR & Sheryians.',
  },
  {
    label: '50K+ req/sec · Winner',
    title: 'Last Server Standing',
    detail: 'Built and optimized Go + SQLite e-commerce APIs past 50K+ requests/second.',
  },
  {
    label: '400+ Solved',
    title: 'LeetCode DSA',
    detail: 'Consistent problem solving across graphs, DP, trees, and sliding window patterns.',
  },
];
