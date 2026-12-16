import React from 'react';

const LIGHT_POSITIONS = {
  'side-soft': { lx: 22, ly: 80, label: 'Broad Soft Window / Side Axis' },
  'low-warm': { lx: 18, ly: 130, label: 'Low-Angle Golden Horizon Light' },
  'broad-diffused': { lx: 110, ly: 22, label: 'Broad Diffused Studio Axis' },
  'side-hard': { lx: 18, ly: 90, label: '90° Sculpted Key Light' },
  'high-key': { lx: 110, ly: 26, label: 'Balanced High-Key Fill + Bright Backdrop' },
  'low-key': { lx: 175, ly: 48, label: 'Feathered Directional Rim / Deep Shadow' },
  backlit: { lx: 110, ly: 155, label: 'Rear Backlight / Luminous Rim' },
  tabletop: { lx: 56, ly: 28, label: 'Overhead Diffusion Scrim + Negative Fill' },
};

export default function LightingDiagram({ mode = 'side-soft' }) {
  const cfg = LIGHT_POSITIONS[mode] || LIGHT_POSITIONS['side-soft'];
  const sx = 110;
  const sy = 90;

  return (
    <div className="bg-[#1B1B1D] border border-[#343437] p-4 rounded-[2px]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF6238]">
          CONCEPTUAL DIRECTION DIAGRAM
        </span>
        <span className="font-mono-tech text-[10px] text-[#AAAAB0]">RELATIVE AXIS ONLY</span>
      </div>
      <svg
        viewBox="0 0 220 180"
        className="w-full max-w-[260px] mx-auto block"
        role="img"
        aria-label={`Conceptual relative light direction schematic: ${cfg.label}`}
      >
        <rect x="1" y="1" width="218" height="178" fill="#101010" stroke="#343437" strokeWidth="1" />
        {/* Camera marker */}
        <rect x="96" y="156" width="28" height="14" fill="#29292D" stroke="#B8B9BC" strokeWidth="1" />
        <text x="110" y="150" textAnchor="middle" fill="#AAAAB0" fontSize="8" fontFamily="Space Mono, monospace">
          CAMERA AXIS
        </text>

        {/* Subject circle */}
        <circle cx={sx} cy={sy} r="18" fill="#222224" stroke="#EDEDEF" strokeWidth="1.5" />
        <text x={sx} y={sy + 3} textAnchor="middle" fill="#EDEDEF" fontSize="8" fontFamily="Space Mono, monospace">
          SUBJECT
        </text>

        {/* Light rays */}
        <line
          x1={cfg.lx}
          y1={cfg.ly}
          x2={sx}
          y2={sy}
          stroke="#FF6238"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Light source symbol */}
        <circle cx={cfg.lx} cy={cfg.ly} r="10" fill="#FF6238" fillOpacity="0.22" stroke="#FF6238" strokeWidth="1.5" />
        <circle cx={cfg.lx} cy={cfg.ly} r="4" fill="#FF6238" />
      </svg>
      <p className="mt-2 font-mono-tech text-[10px] text-[#AAAAB0] text-center">
        {cfg.label} — Illustrative relative orientation (not an exact lighting setup or meter reading).
      </p>
    </div>
  );
}
