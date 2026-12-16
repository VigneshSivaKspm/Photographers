import React, { useState } from 'react';
import { Camera } from 'lucide-react';

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  aspectRatio,
  focalPoint = 'center center',
  loading = 'lazy',
  fetchPriority,
  style = {},
  frameLabel,
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#1B1B1D] ${wrapperClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          onError={() => setHasError(true)}
          style={{ objectPosition: focalPoint, ...style }}
          className={`w-full h-full object-cover block ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[180px] flex flex-col items-center justify-center p-6 bg-[#1B1B1D] text-[#AAAAB0] border border-[#343437]"
        >
          <Camera size={24} strokeWidth={1.4} className="text-[#FF6238] mb-2" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-center">
            Representative Frame Placeholder
          </span>
        </div>
      )}
      {frameLabel && (
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#101010]/80 text-[#EDEDEF] font-mono-tech text-[10px] tracking-[0.14em] uppercase border border-[#343437]"
        >
          {frameLabel}
        </span>
      )}
    </div>
  );
}
