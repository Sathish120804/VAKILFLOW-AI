import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
  accent?: 'navy' | 'gold' | 'emerald' | 'amber';
  onClick?: () => void;
}

const accentStyles = {
  navy: 'bg-[#101D35]/8 text-[#101D35]',
  gold: 'bg-[#F5EFE2] text-[#7D5F2B]',
  emerald: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  hint,
  icon,
  accent = 'navy',
  onClick,
}) => (
  <Card
    onClick={onClick}
    className={cn(
      'p-5 transition-colors',
      onClick && 'cursor-pointer hover:border-[#C6A56C]'
    )}
  >
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-medium text-[#778196]">{label}</p>
        <p className="mt-1.5 text-2xl font-semibold tracking-tight text-[#101D35]">{value}</p>
        {hint && <p className="mt-1 text-xs text-[#778196]">{hint}</p>}
      </div>
      <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', accentStyles[accent])}>
        {icon}
      </div>
    </div>
  </Card>
);
