import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/projects';

interface ProjectMicroPreviewProps {
  project: ProjectItem;
  reducedMotion?: boolean;
}

function KodrLoveablePreview({ reducedMotion }: { reducedMotion?: boolean }) {
  const [step, setStep] = useState(0);
  const steps = [
    { node: 'Planner', action: 'list_files(workspace)', status: '3 files mapped' },
    { node: 'Coder', action: 'write_files(App.tsx)', status: 'Zod path verified' },
    { node: 'Tester', action: 'pod_router(k8s-preview)', status: '18/18 checks passed' },
  ];

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 3), 2200);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <div className="flex h-full w-full flex-col justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-left">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
        <span className="font-mono-meta text-[10px] text-[var(--text-secondary)]">
          LangGraph · Pod Sandbox
        </span>
        <span className="font-mono-meta text-[10px] text-[var(--accent)]">Loop Active</span>
      </div>

      <div className="space-y-2">
        {steps.map((s, idx) => {
          const active = idx === step;
          return (
            <div
              key={s.node}
              className={`flex items-center justify-between rounded-[var(--radius-sm)] border px-3 py-2 transition-colors duration-300 ${
                active
                  ? 'border-[var(--accent)] bg-[var(--bg-secondary)]/70'
                  : 'border-[var(--border-subtle)] bg-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? 'bg-[var(--accent)]' : 'bg-[var(--text-secondary)]/40'
                  }`}
                />
                <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                  {s.node}
                </span>
                <span className="hidden font-mono text-[11px] text-[var(--text-secondary)] sm:inline">
                  {s.action}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[var(--text-secondary)]">{s.status}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RepoLensPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-left">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
        <span className="font-mono-meta text-[10px] text-[var(--text-secondary)]">
          AST Graph · Okapi BM25
        </span>
        <span className="font-mono-meta text-[10px] text-[var(--accent)]">&lt; 2s Index</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {['POST /auth/login', 'authController()', 'userDAO.find()'].map((node, i) => (
          <div key={node} className="flex items-center gap-2">
            <span className="rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-secondary)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]">
              {node}
            </span>
            {i < 2 && <span className="font-mono text-xs text-[var(--accent)]">→</span>}
          </div>
        ))}
      </div>

      <div className="rounded-[var(--radius-sm)] border-l-2 border-[var(--accent)] bg-[var(--bg-secondary)]/45 px-3 py-2">
        <p className="font-mono text-[10px] text-[var(--text-secondary)]">
          Verified Citation · apps/api/src/auth.ts:L42-58
        </p>
        <p className="mt-0.5 text-xs text-[var(--text-primary)]">
          Token-budgeted context assembled with zero vector DB overhead.
        </p>
      </div>
    </div>
  );
}

function AetherPreview() {
  return (
    <div className="grid h-full w-full grid-cols-12 gap-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-left">
      <div className="col-span-5 flex flex-col justify-between border-r border-[var(--border-subtle)] pr-3">
        <span className="font-mono-meta text-[10px] text-[var(--accent)]">SSE Stream</span>
        <div className="space-y-1.5 py-2">
          <div className="h-2 w-4/5 rounded-xs bg-[var(--text-primary)]/80" />
          <div className="h-2 w-full rounded-xs bg-[var(--text-secondary)]/35" />
          <div className="h-2 w-3/4 rounded-xs bg-[var(--text-secondary)]/35" />
          <div className="h-2 w-5/6 rounded-xs bg-[var(--text-secondary)]/25" />
        </div>
        <span className="font-mono text-[10px] text-[var(--text-secondary)]">Split 40/60</span>
      </div>

      <div className="col-span-7 flex flex-col justify-between pl-1">
        <span className="font-mono-meta text-[10px] text-[var(--text-secondary)]">
          Excalidraw Canvas
        </span>
        <svg viewBox="0 0 220 82" className="my-auto w-full" aria-hidden="true">
          <rect x="6" y="24" width="54" height="32" rx="3" fill="#EFEAE0" stroke="#1A241E" strokeWidth="1.2" />
          <text x="33" y="44" textAnchor="middle" fill="#1A241E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Voice
          </text>
          <line x1="60" y1="40" x2="82" y2="40" stroke="#C24D2C" strokeWidth="1.4" />
          <rect x="82" y="24" width="56" height="32" rx="3" fill="#FBF9F5" stroke="#C24D2C" strokeWidth="1.4" />
          <text x="110" y="44" textAnchor="middle" fill="#1A241E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Gemini
          </text>
          <line x1="138" y1="40" x2="160" y2="40" stroke="#C24D2C" strokeWidth="1.4" />
          <rect x="160" y="24" width="54" height="32" rx="3" fill="#EFEAE0" stroke="#1A241E" strokeWidth="1.2" />
          <text x="187" y="44" textAnchor="middle" fill="#1A241E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Nodes
          </text>
        </svg>
        <span className="font-mono text-[10px] text-[var(--text-secondary)]">
          Node-by-node render
        </span>
      </div>
    </div>
  );
}

function CreatorSupportPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-left">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
        <span className="font-mono-meta text-[10px] text-[var(--text-secondary)]">
          Razorpay · ioredis
        </span>
        <span className="font-mono-meta text-[10px] text-[var(--accent)]">Verified Order</span>
      </div>

      <svg viewBox="0 0 260 56" className="w-full" aria-hidden="true">
        <path
          d="M 4 46 C 42 42, 60 28, 96 32 C 132 36, 158 14, 196 18 C 224 21, 240 8, 256 6"
          fill="none"
          stroke="#C24D2C"
          strokeWidth="2"
        />
        <circle cx="96" cy="32" r="3" fill="#1A241E" />
        <circle cx="196" cy="18" r="3" fill="#1A241E" />
        <circle cx="256" cy="6" r="3.5" fill="#C24D2C" />
      </svg>

      <div className="grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-2 font-mono text-[10px] text-[var(--text-secondary)]">
        <span>Signature: HMAC-SHA256</span>
        <span className="text-right text-[var(--text-primary)]">Cache: Redis Hit</span>
      </div>
    </div>
  );
}

export function ProjectMicroPreview({ project, reducedMotion }: ProjectMicroPreviewProps) {
  switch (project.slug) {
    case 'kodr-loveable':
      return <KodrLoveablePreview reducedMotion={reducedMotion} />;
    case 'repolens':
      return <RepoLensPreview />;
    case 'aether-whiteboard-agent':
      return <AetherPreview />;
    case 'creator-support-platform':
      return <CreatorSupportPreview />;
    default:
      return null;
  }
}
