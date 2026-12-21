import React from 'react';

interface TvcLogoProps {
  className?: string;
  variant?: 'inline' | 'stacked' | 'mark-only';
  markColor?: string;
}

export const TvcLogo: React.FC<TvcLogoProps> = ({
  className = '',
  variant = 'inline',
  markColor = '#03B16C'
}) => {
  const CactusMark = (
    <svg
      viewBox="0 0 88 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-9 w-auto shrink-0"
      aria-hidden="true"
    >
      {/* Rounded container representing the TVC negative-space block */}
      <rect x="2" y="2" width="84" height="120" rx="16" fill={markColor} />
      {/* Cardón main silhouette in negative space (white) */}
      <path
        d="M32 122L28 74C16 74 10 66 10 52V40C10 34 15 30 20 30C25 30 29 34 29 40V51C29 54 31 56 34 56L33 28C33 14 43 8 54 8C64 8 68 15 68 27L67 60C71 60 73 57 73 52V24C73 18 77 14 82 14C85 14 86 16 86 20V60C86 73 79 81 66 82L64 122H32Z"
        fill="#FFFFFF"
      />
      {/* Cactus Flower on upper-left of main stem */}
      <path
        d="M33 26C30 21 24 19 20 22C17 24 18 28 21 30C17 31 15 35 18 39C20 42 25 41 28 38C29 42 34 43 37 40C39 37 37 33 34 31L39 28L33 26Z"
        fill={markColor}
      />
      <path
        d="M31 27C28 23 23 22 21 24C19 26 20 29 23 30C19 31 18 35 20 37C22 39 26 38 28 35C29 39 33 39 35 37C36 35 35 32 32 30L37 28L31 27Z"
        fill="#FFFFFF"
      />
      {/* Characteristic spine dots from TVC Brand Manual */}
      <circle cx="48" cy="24" r="2.2" fill={markColor} />
      <circle cx="58" cy="36" r="2.2" fill={markColor} />
      <circle cx="44" cy="48" r="2.2" fill={markColor} />
      <circle cx="20" cy="44" r="2" fill={markColor} />
      <circle cx="56" cy="62" r="2.2" fill={markColor} />
      <circle cx="38" cy="72" r="2.2" fill={markColor} />
      <circle cx="79" cy="36" r="2" fill={markColor} />
      <circle cx="76" cy="58" r="2" fill={markColor} />
      <circle cx="52" cy="86" r="2.2" fill={markColor} />
      <circle cx="45" cy="105" r="2.2" fill={markColor} />
    </svg>
  );

  if (variant === 'mark-only') {
    return <span className={`inline-flex items-center ${className}`}>{CactusMark}</span>;
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        {CactusMark}
        <div className="flex flex-col leading-snug font-display tracking-wider text-[#03B16C] dark:text-[#07C845]">
          <span className="text-sm">Tucumán</span>
          <span className="text-sm">Videojuegos</span>
          <span className="text-sm">Cooperativa</span>
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {CactusMark}
      <span className="font-display text-sm sm:text-lg tracking-wider text-[#0D1612] dark:text-[#F2F7F4]">
        TVC <span className="text-[#03B16C] dark:text-[#07C845]">Cooperativa</span>
      </span>
    </span>
  );
};
