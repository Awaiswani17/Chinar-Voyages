import React from 'react';

export default function BrandLogo({ inverted = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const titleSize = size === 'sm' ? 'text-[19px]' : 'text-[22px]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={`${iconSize} shrink-0 ${inverted ? 'text-white' : 'text-ink'}`}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.18"
        />
        <path
          d="M7 27L16.5 14L22.5 22L26.5 17L33 27H7Z"
          fill="currentColor"
        />
        <path
          d="M16.5 14L19.5 18.2L14 19.5L16.5 14Z"
          fill={inverted ? '#111110' : '#FAFAF8'}
          fillOpacity="0.88"
        />
        <path
          d="M11 30.5C14.5 29.2 17.5 31.6 20.5 30.2C23.5 28.8 26.5 31.2 29.5 29.8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none">
        <div
          className={`font-serif font-bold tracking-[-0.02em] ${titleSize} ${
            inverted ? 'text-white' : 'text-ink'
          }`}
        >
          Chinar Voyages
        </div>
        <div
          className={`mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase ${
            inverted ? 'text-white/65' : 'text-muted'
          }`}
        >
          Kashmir &amp; Ladakh
        </div>
      </div>
    </div>
  );
}
