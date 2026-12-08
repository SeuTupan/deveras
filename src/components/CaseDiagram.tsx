import React from 'react';

interface CaseDiagramProps {
  type: 'argus' | 'uti' | 'itaqui';
}

export const CaseDiagram: React.FC<CaseDiagramProps> = ({ type }) => {
  if (type === 'argus') {
    return (
      <svg
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-36"
        aria-hidden="true"
      >
        {/* Subtle technical grid */}
        <path
          d="M20 75H340 M180 18V132"
          stroke="#DFDCD7"
          strokeDasharray="3 4"
          strokeWidth="1"
        />
        {/* Layers: UI -> API -> DB -> CI/CD */}
        <rect x="24" y="48" width="68" height="54" rx="10" fill="#F4F2EF" stroke="#141417" strokeWidth="1.4" />
        <text x="58" y="72" textAnchor="middle" fill="#141417" fontSize="10" fontFamily="JetBrains Mono">
          UI / WEB
        </text>
        <text x="58" y="88" textAnchor="middle" fill="#55535C" fontSize="8" fontFamily="JetBrains Mono">
          Frontend
        </text>

        <rect x="142" y="48" width="76" height="54" rx="10" fill="#141417" />
        <text x="180" y="72" textAnchor="middle" fill="#F4F2EF" fontSize="10" fontFamily="JetBrains Mono">
          ARGUS API
        </text>
        <text x="180" y="88" textAnchor="middle" fill="#F23B45" fontSize="8" fontFamily="JetBrains Mono">
          CI/CD · Core
        </text>

        <rect x="268" y="48" width="68" height="54" rx="10" fill="#F4F2EF" stroke="#141417" strokeWidth="1.4" />
        <text x="302" y="72" textAnchor="middle" fill="#141417" fontSize="10" fontFamily="JetBrains Mono">
          DATA
        </text>
        <text x="302" y="88" textAnchor="middle" fill="#55535C" fontSize="8" fontFamily="JetBrains Mono">
          SQL / Infra
        </text>

        {/* Directed red pipeline */}
        <path d="M92 75H142" stroke="#B81D2B" strokeWidth="2" />
        <path d="M218 75H268" stroke="#B81D2B" strokeWidth="2" />
        <circle cx="117" cy="75" r="3.5" fill="#F23B45" />
        <circle cx="243" cy="75" r="3.5" fill="#F23B45" />
      </svg>
    );
  }

  if (type === 'uti') {
    return (
      <svg
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-36"
        aria-hidden="true"
      >
        {/* Probability distribution curves (Monte Carlo) */}
        <path d="M24 122H336" stroke="#141417" strokeWidth="1.2" />
        <path d="M40 24V126" stroke="#DFDCD7" strokeWidth="1.2" />
        {/* Baseline curve */}
        <path
          d="M44 120 C 90 118, 122 44, 165 44 C 208 44, 240 118, 324 120"
          stroke="#141417"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Optimized allocation curve */}
        <path
          d="M44 120 C 110 118, 155 28, 205 28 C 255 28, 278 118, 328 120"
          stroke="#F23B45"
          strokeWidth="2.2"
          fill="#F23B45"
          fillOpacity="0.08"
        />
        {/* Threshold line */}
        <line x1="205" y1="22" x2="205" y2="122" stroke="#B81D2B" strokeDasharray="3 3" strokeWidth="1.2" />
        <circle cx="205" cy="28" r="4" fill="#F23B45" />
        <text x="215" y="34" fill="#B81D2B" fontSize="9" fontFamily="JetBrains Mono">
          E[alocação]
        </text>
        <text x="52" y="138" fill="#55535C" fontSize="8.5" fontFamily="JetBrains Mono">
          Monte Carlo · n = 10⁴ cenários · restrições UTI
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-36"
      aria-hidden="true"
    >
      {/* Discrete-event port vehicle flow */}
      <path d="M36 75 H122 L176 42 H260 L318 75" stroke="#DFDCD7" strokeWidth="2" />
      <path d="M122 75 L176 108 H260 L318 75" stroke="#F23B45" strokeWidth="2.4" />

      {/* Nodes */}
      {[
        { x: 36, y: 75, label: 'GATE', active: true },
        { x: 122, y: 75, label: 'SPLIT', active: true },
        { x: 176, y: 42, label: 'FILA A', active: false },
        { x: 260, y: 42, label: 'PÁTIO', active: false },
        { x: 176, y: 108, label: 'ROTA Y', active: true },
        { x: 260, y: 108, label: 'BERÇO', active: true },
        { x: 318, y: 75, label: 'OUT', active: true },
      ].map((n) => (
        <g key={n.label}>
          <circle
            cx={n.x}
            cy={n.y}
            r="6.5"
            fill={n.active ? '#F23B45' : '#F4F2EF'}
            stroke={n.active ? '#141417' : '#8C8A94'}
            strokeWidth="1.5"
          />
          <text
            x={n.x}
            y={n.y + (n.y < 60 ? -13 : 20)}
            textAnchor="middle"
            fill={n.active ? '#141417' : '#76747E'}
            fontSize="8.5"
            fontFamily="JetBrains Mono"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
};
