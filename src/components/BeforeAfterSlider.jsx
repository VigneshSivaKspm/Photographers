import React, { useId, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  imageSrc,
  alt,
  beforeLabel,
  afterLabel,
  beforeFilter,
  afterFilter,
  title,
  explanation,
}) {
  const [position, setPosition] = useState(52);
  const sliderId = useId();

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#080808] border border-[#343437] overflow-hidden select-none">
        {/* After Layer (Full Background) */}
        <img
          src={imageSrc}
          alt={`${alt} — ${afterLabel}`}
          style={{ filter: afterFilter }}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        {/* Before Layer (Clipped by slider percentage) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={imageSrc}
            alt={`${alt} — ${beforeLabel}`}
            style={{ filter: beforeFilter }}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Vertical Divider Line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-[2px] bg-[#FF6238] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#FF6238] text-[#101010] border-2 border-[#101010] flex items-center justify-center shadow-lg">
            <MoveHorizontal size={16} strokeWidth={2} />
          </div>
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#101010]/85 border border-[#343437] font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#EDEDEF] pointer-events-none">
          BEFORE: {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#101010]/85 border border-[#FF6238]/60 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FF6238] pointer-events-none">
          AFTER: {afterLabel}
        </span>

        {/* Native accessible range overlay */}
        <label htmlFor={sliderId} className="sr-only">
          Adjust before and after comparison split for {title}
        </label>
        <input
          id={sliderId}
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-valuetext={`${position}% Before, ${100 - position}% After`}
          className="comparison-range absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      {/* Explicit visible slider bar + readout for keyboard and touch precision */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1B1B1D] border border-[#343437] px-4 py-3">
        <div className="flex items-center gap-3 flex-1">
          <span className="font-mono-tech text-[11px] text-[#AAAAB0] shrink-0">
            SPLIT {position}%
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={position}
            aria-label={`Keyboard slider for ${title}`}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="w-full accent-[#FF6238] cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPosition(100)}
            className="px-2.5 py-1 text-[11px] font-mono-tech uppercase border border-[#343437] hover:border-[#FF6238] text-[#EDEDEF] cursor-pointer"
          >
            View Before
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="px-2.5 py-1 text-[11px] font-mono-tech uppercase border border-[#343437] hover:border-[#FF6238] text-[#EDEDEF] cursor-pointer"
          >
            50/50
          </button>
          <button
            type="button"
            onClick={() => setPosition(0)}
            className="px-2.5 py-1 text-[11px] font-mono-tech uppercase border border-[#343437] hover:border-[#FF6238] text-[#EDEDEF] cursor-pointer"
          >
            View After
          </button>
        </div>
      </div>

      <p className="text-sm text-[#AAAAB0] leading-relaxed">{explanation}</p>
    </div>
  );
}
