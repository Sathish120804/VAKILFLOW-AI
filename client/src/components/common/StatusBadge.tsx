import React from 'react';
import { Badge } from '@/components/ui/badge';
import type { CaseStatus, PriorityLevel } from '@/types';

export const CaseStatusBadge: React.FC<{ status: CaseStatus }> = ({ status }) => {
  const variantMap: Record<CaseStatus, 'info' | 'warning' | 'gold' | 'success' | 'secondary' | 'default'> = {
    Active: 'info',
    'Argue / Hearing': 'warning',
    'Evidence Stage': 'gold',
    'Judgment Reserved': 'default',
    'Pending Filing': 'secondary',
    Disposed: 'success',
  };

  return <Badge variant={variantMap[status]}>{status}</Badge>;
};

export const PriorityBadge: React.FC<{ priority: PriorityLevel }> = ({ priority }) => {
  const variantMap: Record<PriorityLevel, 'danger' | 'warning' | 'secondary'> = {
    High: 'danger',
    Medium: 'warning',
    Low: 'secondary',
  };
  return <Badge variant={variantMap[priority]}>{priority}</Badge>;
};
