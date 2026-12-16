import React from 'react';

const NODES = [
  { name: 'Coimbatore', x: 78, y: 162, primary: true },
  { name: 'Ooty', x: 56, y: 122 },
  { name: 'Pollachi', x: 74, y: 186 },
  { name: 'Tiruppur', x: 108, y: 162 },
  { name: 'Erode', x: 132, y: 144 },
  { name: 'Salem', x: 158, y: 122 },
  { name: 'Hosur', x: 172, y: 66 },
  { name: 'Chennai', x: 254, y: 62, primary: true },
  { name: 'Mahabalipuram', x: 252, y: 92 },
  { name: 'Puducherry', x: 232, y: 132 },
  { name: 'Trichy', x: 168, y: 178 },
  { name: 'Thanjavur', x: 202, y: 192 },
  { name: 'Kodaikanal', x: 106, y: 214 },
  { name: 'Madurai', x: 138, y: 236, primary: true },
  { name: 'Tirunelveli', x: 118, y: 292 },
];

export default function RegionalCoverageIllustration() {
  return (
    <div className="bg-[#101010] border border-[#343437] p-5 rounded-[2px]">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238]">
          CONCEPTUAL REGIONAL SCHEMATIC
        </span>
        <span className="font-mono-tech text-[10px] text-[#AAAAB0]">NOT A LIVE MAP</span>
      </div>
      <svg
        viewBox="0 0 320 330"
        className="w-full max-w-[320px] mx-auto block"
        role="img"
        aria-label="Conceptual schematic showing illustrative Tamil Nadu and South Indian photography location hubs"
      >
        <rect x="0" y="0" width="320" height="330" fill="#101010" />
        {/* Stylized coastline & western ghats schematic lines */}
        <path
          d="M 48 92 Q 36 170 68 235 T 106 314 L 160 296 Q 214 235 236 174 T 264 42"
          fill="none"
          stroke="#343437"
          strokeWidth="1.5"
        />
        {/* Conceptual connecting arcs from Coimbatore hub */}
        {NODES.filter((n) => n.name !== 'Coimbatore').map((n) => (
          <line
            key={n.name}
            x1="78"
            y1="162"
            x2={n.x}
            y2={n.y}
            stroke="#343437"
            strokeWidth="0.75"
            strokeDasharray="2 3"
          />
        ))}
        {NODES.map((n) => (
          <g key={n.name}>
            <circle
              cx={n.x}
              cy={n.y}
              r={n.primary ? 5 : 3}
              fill={n.primary ? '#FF6238' : '#EDEDEF'}
            />
            <text
              x={n.x + 7}
              y={n.y + 3}
              fill={n.primary ? '#EDEDEF' : '#AAAAB0'}
              fontSize="8.5"
              fontFamily="Space Mono, monospace"
            >
              {n.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
