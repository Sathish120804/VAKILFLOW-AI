import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className,
}) => (
  <Card className={cn('flex flex-col items-center justify-center px-6 py-12 text-center', className)}>
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F5F0] text-[#101D35]">
      {icon}
    </div>
    <h3 className="text-sm font-semibold text-[#101D35]">{title}</h3>
    <p className="mt-1 max-w-sm text-xs text-[#778196]">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </Card>
);
