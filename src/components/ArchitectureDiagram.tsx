import type { ProjectDiagramNode } from '../data/projects';

interface ArchitectureDiagramProps {
  title: string;
  nodes: ProjectDiagramNode[];
}

export function ArchitectureDiagram({ title, nodes }: ArchitectureDiagramProps) {
  const boxWidth = 156;
  const boxHeight = 76;
  const gap = 36;
  const startX = 16;
  const y = 32;
  const totalWidth = startX * 2 + nodes.length * boxWidth + (nodes.length - 1) * gap;

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="font-mono-meta text-[var(--ink-tertiary)]">System Architecture</p>
        <p className="font-mono-meta text-[var(--ink-secondary)]">{title}</p>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          role="img"
          aria-label={`Architecture diagram: ${title}`}
          viewBox={`0 0 ${totalWidth} 140`}
          className="h-auto min-w-[680px] w-full"
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#B83B24" />
            </marker>
          </defs>

          {nodes.map((node, i) => {
            const x = startX + i * (boxWidth + gap);
            const hasNext = i < nodes.length - 1;
            const lineStartX = x + boxWidth;
            const lineEndX = x + boxWidth + gap - 4;
            const midY = y + boxHeight / 2;

            return (
              <g key={node.id}>
                {hasNext && (
                  <line
                    x1={lineStartX}
                    y1={midY}
                    x2={lineEndX}
                    y2={midY}
                    stroke="#141413"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    markerEnd="url(#arch-arrow)"
                  />
                )}
                <rect
                  x={x}
                  y={y}
                  width={boxWidth}
                  height={boxHeight}
                  rx="3"
                  fill="#FAF8F5"
                  stroke="#141413"
                  strokeOpacity="0.18"
                  strokeWidth="1.2"
                />
                <text
                  x={x + 14}
                  y={y + 30}
                  fill="#141413"
                  fontFamily="DM Sans, system-ui, sans-serif"
                  fontSize="13.5"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                <text
                  x={x + 14}
                  y={y + 52}
                  fill="#57554F"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.5"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
