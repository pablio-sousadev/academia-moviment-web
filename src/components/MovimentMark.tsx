import React from 'react';

interface MovimentMarkProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

export function MovimentMark({
  variant = 'dark',
  showWordmark = true,
  className = '',
}: MovimentMarkProps) {
  const secondaryStroke =
    variant === 'dark' ? 'oklch(0.96 0.004 25)' : 'oklch(0.16 0.010 20)';
  const wordmarkColor =
    variant === 'dark' ? 'text-ink-light' : 'text-ink';

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <svg
        viewBox="0 0 220 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-auto sm:h-8"
        aria-hidden="true"
      >
        {/* M em vermelho MVT */}
        <path
          d="M5 42V10.5C5 6.4 10.1 4.5 12.9 7.5L26.8 22.8C29.4 25.6 33.8 25.6 36.4 22.8L50.3 7.5C53.1 4.5 58.2 6.4 58.2 10.5V42"
          stroke="oklch(0.55 0.225 25)"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* V + barra superior do T conectada */}
        <path
          d="M72 6.5L88.8 38.2C90.9 42.2 96.7 42.2 98.8 38.2L115.6 6.5H194"
          stroke={secondaryStroke}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Haste vertical do T */}
        <path
          d="M155 6.5V42"
          stroke={secondaryStroke}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`mt-0.5 text-[9px] font-semibold tracking-[0.44em] uppercase leading-none ${wordmarkColor}`}
        >
          MOVIMENT
        </span>
      )}
    </span>
  );
}
