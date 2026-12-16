import React from 'react';
import { Info } from 'lucide-react';

export default function DemoNotice({ children, theme = 'dark', className = '' }) {
  const isLight = theme === 'light';
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-[2px] border text-xs leading-relaxed ${
        isLight
          ? 'bg-[#EFEBE3] border-[#D6CCBB] text-[#595960]'
          : 'bg-[#1B1B1D] border-[#343437] text-[#AAAAB0]'
      } ${className}`}
    >
      <Info
        size={15}
        strokeWidth={1.6}
        className={`shrink-0 mt-0.5 ${isLight ? 'text-[#B83D20]' : 'text-[#FF6238]'}`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  );
}
