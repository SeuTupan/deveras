import React, { useMemo, useState } from 'react';
import { RotateCcw, AlertTriangle, Route } from 'lucide-react';
import type { Locale } from '../data/content';

interface NodeDef {
  id: string;
  x: number;
  y: number;
}

interface EdgeDef {
  id: string;
  from: string;
  to: string;
  weight: number;
}

const NODES: NodeDef[] = [
  { id: 'A', x: 80, y: 190 },
  { id: 'B', x: 225, y: 80 },
  { id: 'C', x: 225, y: 200 },
  { id: 'D', x: 245, y: 310 },
  { id: 'E', x: 410, y: 110 },
  { id: 'F', x: 420, y: 265 },
  { id: 'G', x: 565, y: 140 },
  { id: 'H', x: 640, y: 240 },
];

const EDGES: EdgeDef[] = [
  { id: 'A-B', from: 'A', to: 'B', weight: 4 },
  { id: 'A-C', from: 'A', to: 'C', weight: 3 },
  { id: 'A-D', from: 'A', to: 'D', weight: 6 },
  { id: 'B-C', from: 'B', to: 'C', weight: 2 },
  { id: 'B-E', from: 'B', to: 'E', weight: 5 },
  { id: 'C-D', from: 'C', to: 'D', weight: 4 },
  { id: 'C-E', from: 'C', to: 'E', weight: 3 },
  { id: 'C-F', from: 'C', to: 'F', weight: 6 },
  { id: 'D-F', from: 'D', to: 'F', weight: 3 },
  { id: 'D-G', from: 'D', to: 'G', weight: 9 },
  { id: 'E-F', from: 'E', to: 'F', weight: 2 },
  { id: 'E-G', from: 'E', to: 'G', weight: 4 },
  { id: 'F-H', from: 'F', to: 'H', weight: 4 },
  { id: 'G-H', from: 'G', to: 'H', weight: 3 },
];

function solveShortestPath(origin: string, target: string, blocked: Set<string>) {
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const prevEdge: Record<string, string | null> = {};
  const unvisited = new Set<string>();

  for (const n of NODES) {
    dist[n.id] = Infinity;
    prev[n.id] = null;
    prevEdge[n.id] = null;
    unvisited.add(n.id);
  }
  dist[origin] = 0;

  while (unvisited.size > 0) {
    let current: string | null = null;
    let best = Infinity;
    for (const id of unvisited) {
      if (dist[id] < best) {
        best = dist[id];
        current = id;
      }
    }
    if (!current || best === Infinity) break;
    unvisited.delete(current);
    if (current === target) break;

    for (const e of EDGES) {
      if (blocked.has(e.id)) continue;
      const neighbor = e.from === current ? e.to : e.to === current ? e.from : null;
      if (!neighbor || !unvisited.has(neighbor)) continue;
      const alt = dist[current] + e.weight;
      if (alt < dist[neighbor]) {
        dist[neighbor] = alt;
        prev[neighbor] = current;
        prevEdge[neighbor] = e.id;
      }
    }
  }

  if (dist[target] === Infinity) return { path: [] as string[], edgeIds: new Set<string>(), cost: null };

  const path: string[] = [];
  const edgeIds = new Set<string>();
  let curr: string | null = target;
  while (curr) {
    path.unshift(curr);
    const pe = prevEdge[curr];
    if (pe) edgeIds.add(pe);
    curr = prev[curr];
  }
  return { path, edgeIds, cost: dist[target] };
}

interface RouteLabProps {
  locale: Locale;
}

export const RouteLab: React.FC<RouteLabProps> = ({ locale }) => {
  const [blockedEdges, setBlockedEdges] = useState<Set<string>>(() => new Set(['C-E']));
  const [activePreset, setActivePreset] = useState<string>('bottleneck');

  const nodeMap = useMemo(() => {
    const map: Record<string, NodeDef> = {};
    NODES.forEach((n) => (map[n.id] = n));
    return map;
  }, []);

  const result = useMemo(() => solveShortestPath('A', 'H', blockedEdges), [blockedEdges]);

  const toggleEdge = (edgeId: string) => {
    setActivePreset('custom');
    setBlockedEdges((prev) => {
      const next = new Set(prev);
      if (next.has(edgeId)) next.delete(edgeId);
      else next.add(edgeId);
      return next;
    });
  };

  const applyPreset = (id: string, edges: string[]) => {
    setActivePreset(id);
    setBlockedEdges(new Set(edges));
  };

  const presets = [
    { id: 'normal', label: locale === 'pt' ? 'Operação livre' : 'Clear flow', edges: [] },
    { id: 'bottleneck', label: locale === 'pt' ? 'Bloquear rota central' : 'Block central route', edges: ['C-E'] },
    { id: 'peak', label: locale === 'pt' ? 'Simular 2 gargalos' : 'Simulate 2 bottlenecks', edges: ['C-E', 'A-B'] },
  ];

  return (
    <section id="laboratorio" className="bg-[#0C0C0F] text-white py-24 sm:py-28 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF263A]">
              {locale === 'pt' ? 'Deveras Lab · Simulador ao vivo' : 'Deveras Lab · Live Simulator'}
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-none">
              {locale === 'pt'
                ? 'Bloqueie um caminho e veja a nova rota aparecer.'
                : 'Block a path and watch the optimal route adapt.'}
            </h2>
            <p className="mt-3 text-base text-white/65">
              {locale === 'pt'
                ? 'Clique em qualquer linha do mapa para simular um imprevisto operacional. O sistema recalcula automaticamente o trajeto mais rápido.'
                : 'Click any line to simulate an operational disruption. The engine immediately finds the fastest alternative.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id, p.edges)}
                className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                  activePreset === p.id
                    ? 'bg-[#E5192B] border-[#FF263A] text-white'
                    : 'bg-white/5 border-white/10 text-white/75 hover:border-white/30'
                }`}
              >
                {p.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => applyPreset('normal', [])}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-white/60 hover:text-white border border-white/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {locale === 'pt' ? 'Limpar' : 'Reset'}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Map */}
          <div className="lg:col-span-8 rounded-[28px] bg-[#141419] border border-white/10 p-5 sm:p-6">
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 720 380" className="w-full min-w-[500px] h-auto select-none">
                {EDGES.map((edge) => {
                  const a = nodeMap[edge.from];
                  const b = nodeMap[edge.to];
                  const isBlocked = blockedEdges.has(edge.id);
                  const isOptimal = result.edgeIds.has(edge.id);
                  const mx = (a.x + b.x) / 2;
                  const my = (a.y + b.y) / 2;

                  return (
                    <g key={edge.id} onClick={() => toggleEdge(edge.id)} className="cursor-pointer group">
                      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth="24" />
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={isBlocked ? '#5A2229' : isOptimal ? '#FF263A' : '#32323E'}
                        strokeWidth={isOptimal ? 4 : 2}
                        strokeDasharray={isBlocked ? '5 6' : isOptimal ? '10 8' : undefined}
                        className={`${isOptimal ? 'animate-flow-dash' : ''} transition-colors group-hover:stroke-[#FF263A]`}
                      />
                      <rect
                        x={mx - 15}
                        y={my - 11}
                        width="30"
                        height="22"
                        rx="6"
                        fill={isBlocked ? '#2A1418' : isOptimal ? '#E5192B' : '#0C0C0F'}
                        stroke={isBlocked || isOptimal ? '#FF263A' : '#3A3A47'}
                      />
                      <text
                        x={mx}
                        y={my + 4}
                        textAnchor="middle"
                        fill={isBlocked ? '#FF263A' : isOptimal ? '#FFFFFF' : '#B5B4BF'}
                        fontSize="11"
                        fontFamily="Space Grotesk"
                        fontWeight="700"
                      >
                        {isBlocked ? '×' : `${edge.weight}m`}
                      </text>
                    </g>
                  );
                })}

                {NODES.map((node) => {
                  const isStart = node.id === 'A';
                  const isEnd = node.id === 'H';
                  const inPath = result.path.includes(node.id);
                  return (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="20"
                        fill={isEnd ? '#E5192B' : isStart ? '#FFFFFF' : inPath ? '#251418' : '#191920'}
                        stroke={isEnd || inPath ? '#FF263A' : isStart ? '#FFFFFF' : '#4C4C5A'}
                        strokeWidth="2"
                      />
                      <text
                        x={node.x}
                        y={node.y + 4.5}
                        textAnchor="middle"
                        fill={isStart ? '#0C0C0F' : '#FFFFFF'}
                        fontSize="13"
                        fontFamily="Space Grotesk"
                        fontWeight="700"
                      >
                        {node.id}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Crystal-Clear Business Readout */}
          <div className="lg:col-span-4 rounded-[28px] bg-[#141419] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF263A]">
                <Route className="h-4 w-4" />
                {locale === 'pt' ? 'Melhor rota ativa' : 'Active optimal route'}
              </span>

              <div className="mt-6 rounded-2xl bg-[#0C0C0F] border border-white/10 p-5">
                <span className="text-xs text-white/50">
                  {locale === 'pt' ? 'Tempo total estimado' : 'Estimated total time'}
                </span>
                {result.cost !== null ? (
                  <>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-display text-5xl font-extrabold text-white">
                        {result.cost}
                      </span>
                      <span className="text-sm font-semibold text-[#FF263A]">min</span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                      {result.path.map((n, idx) => (
                        <React.Fragment key={n}>
                          <span
                            className={`px-2.5 py-1 rounded-md ${
                              idx === result.path.length - 1
                                ? 'bg-[#E5192B] text-white'
                                : idx === 0
                                ? 'bg-white text-[#0C0C0F]'
                                : 'bg-white/10 text-white'
                            }`}
                          >
                            {n}
                          </span>
                          {idx < result.path.length - 1 && <span className="text-white/35">→</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="mt-3 flex items-center gap-2 text-sm text-[#FF263A]">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>
                      {locale === 'pt'
                        ? 'Todos os caminhos bloqueados — libere uma rota.'
                        : 'All paths blocked — unblock a route.'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 text-sm text-white/65 leading-relaxed">
              {locale === 'pt'
                ? 'É exatamente assim que a otimização funciona na prática: quando surge um imprevisto, o sistema encontra o melhor desvio em milissegundos.'
                : 'This is how optimization works in production: when disruptions hit, the system finds the best alternative in milliseconds.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
