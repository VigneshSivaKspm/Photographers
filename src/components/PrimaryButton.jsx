import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function PrimaryButton({
  children,
  onClick,
  href,
  type = 'button',
  variant = 'orange',
  className = '',
  icon = true,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2.5 min-h-[54px] px-6 sm:px-7 rounded-[2px] font-semibold text-sm sm:text-[15px] tracking-[0.02em] transition-all duration-200 cursor-pointer group';

  const variants = {
    orange:
      'bg-[#FF6238] text-[#101010] hover:bg-[#ff7652] active:translate-y-[1px]',
    dark: 'bg-[#101010] text-[#F8F7F3] hover:bg-[#29292D] active:translate-y-[1px]',
    outlineDark:
      'bg-transparent border border-[#343437] text-[#EDEDEF] hover:border-[#FF6238] hover:text-[#FF6238]',
    outlineLight:
      'bg-transparent border border-[#B8B9BC] text-[#202024] hover:border-[#101010] hover:bg-[#101010] hover:text-[#F8F7F3]',
  };

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={18}
          strokeWidth={1.6}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}

export function EditorialTextLink({ children, href, onClick, theme = 'dark', className = '' }) {
  const color =
    theme === 'light'
      ? 'text-[#202024] hover:text-[#B83D20] border-[#B8B9BC]'
      : 'text-[#EDEDEF] hover:text-[#FF6238] border-[#343437]';

  const inner = (
    <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] pb-1 border-b transition-colors group">
      <span>{children}</span>
      <ArrowUpRight
        size={14}
        strokeWidth={1.6}
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </span>
  );

  if (href) {
    return (
      <a href={href} className={`inline-block ${color} ${className}`}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-block bg-transparent cursor-pointer ${color} ${className}`}
    >
      {inner}
    </button>
  );
}
