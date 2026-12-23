import React from 'react';

interface LogoProps {
  compact?: boolean;
  onDark?: boolean;
  className?: string;
}

/**
 * Compact minimal Shop Ease brand logo preserving Royal Purple + Sunshine Yellow identity.
 */
export const Logo: React.FC<LogoProps> = ({ compact = false, onDark = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-1.5 select-none ${className}`}>
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="18"
          fill={onDark ? '#FFD43B' : 'var(--accent-dark)'}
        />
        <path
          d="M22 25V20C22 14.477 26.477 10 32 10C37.523 10 42 14.477 42 20V25"
          stroke={onDark ? 'var(--accent-dark)' : '#FFD43B'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M14 25C14 22.791 15.791 21 18 21H46C48.209 21 50 22.791 50 25L47.6 47.6C47.3 50.7 44.7 53 41.6 53H22.4C19.3 53 16.7 50.7 16.4 47.6L14 25Z"
          fill={onDark ? 'var(--accent-dark)' : '#FFD43B'}
        />
        <path
          d="M23.5 34C26 39.2 38 39.2 40.5 34"
          stroke={onDark ? '#FFD43B' : 'var(--accent-dark)'}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-display font-bold leading-none tracking-tight ${
          compact ? 'text-[1.1rem]' : 'text-[1.3rem] sm:text-[1.4rem]'
        } ${onDark ? 'text-white' : 'text-accent-dark'}`}
      >
        Shop{' '}
        <span className={onDark ? 'text-[#FFD43B]' : 'text-accent'}>Ease</span>
      </span>
    </span>
  );
};
