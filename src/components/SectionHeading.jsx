import React from 'react';

export default function SectionHeading({
  label,
  title,
  description,
  theme = 'dark',
  align = 'left',
  titleSize = 'exhibition',
  className = '',
}) {
  const isLight = theme === 'light';
  const labelColor = isLight ? 'text-[#B83D20]' : 'text-[#FF6238]';
  const titleColor = isLight ? 'text-[#202024]' : 'text-[#EDEDEF]';
  const descColor = isLight ? 'text-[#595960]' : 'text-[#AAAAB0]';
  const ruleColor = isLight ? 'bg-[#E2E2E3]' : 'bg-[#343437]';

  const headingClass =
    titleSize === 'secondary' ? 'type-secondary-h2' : 'type-exhibition-h2';

  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {label && (
        <div className="inline-flex items-center gap-3 mb-4">
          <span className={`w-6 h-[1px] ${ruleColor}`} aria-hidden="true" />
          <span
            className={`font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.18em] ${labelColor}`}
          >
            {label}
          </span>
        </div>
      )}
      <h2 className={`${headingClass} uppercase ${titleColor} max-w-[16ch]`}>
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] sm:text-[17px] leading-relaxed max-w-[62ch] ${descColor}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
