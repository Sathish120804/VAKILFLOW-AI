import React from 'react';
import { cn } from '@/utils/cn';

interface TabOption {
  value: string;
  label: string;
  count?: number;
}

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  options: TabOption[];
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ value, onValueChange, options, className }) => {
  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-1',
        className
      )}
      role="tablist"
    >
      {options.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onValueChange(tab.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              active
                ? 'bg-white text-[#101D35] shadow-xs'
                : 'text-[#778196] hover:text-[#202A39]'
            )}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.2 text-[10px]',
                  active ? 'bg-[#101D35]/10 text-[#101D35]' : 'bg-[#E7E8EC] text-[#778196]'
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
