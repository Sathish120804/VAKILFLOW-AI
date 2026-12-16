import React from 'react';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

/**
 * Original VakilFlow AI brand mark combining a folded legal document motif
 * with balanced scales of justice.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className,
}) => {
  const isLight = variant === 'light';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="9"
          fill={isLight ? '#182A4A' : '#101D35'}
          stroke={isLight ? '#C6A56C' : 'none'}
          strokeOpacity={isLight ? '0.45' : '0'}
        />
        <path
          d="M12 11.5H23.5L28 16V28.5C28 29.6046 27.1046 30.5 26 30.5H14C12.8954 30.5 12 29.6046 12 28.5V11.5Z"
          stroke="#C6A56C"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M23.5 11.5V16H28" stroke="#C6A56C" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M20 14.5V26" stroke="#F7F5F0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15.5 17.5H24.5" stroke="#C6A56C" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M15.5 17.5L13.75 21.5C14.75 22.3 16.25 22.3 17.25 21.5L15.5 17.5Z"
          stroke="#F7F5F0"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M24.5 17.5L22.75 21.5C23.75 22.3 25.25 22.3 26.25 21.5L24.5 17.5Z"
          stroke="#F7F5F0"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M17.5 26H22.5" stroke="#C6A56C" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'text-[17px] font-semibold tracking-tight',
              isLight ? 'text-white' : 'text-[#101D35]'
            )}
          >
            VakilFlow <span className="text-[#C6A56C]">AI</span>
          </span>
          <span
            className={cn(
              'mt-0.5 text-[10px] font-medium tracking-wider uppercase',
              isLight ? 'text-slate-300' : 'text-[#778196]'
            )}
          >
            Legal Practice OS
          </span>
        </div>
      )}
    </div>
  );
};
