import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, CheckCircle2, Circle, Clock, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PriorityBadge } from '@/components/common/StatusBadge';
import { useApp } from '@/contexts/AppContext';

export const MyDayPage: React.FC = () => {
  const navigate = useNavigate();
  const { hearings, tasks, toggleTask } = useApp();

  const todaysHearings = hearings.filter((h) => h.date === '2026-12-16');
  const openTasks = tasks.filter((t) => !t.completed);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Day — Court & Chamber Focus"
        subtitle="Wednesday, 16 December 2026 · Prioritised hearings and preparation checklist"
        actions={
          <Button variant="secondary" size="sm" onClick={() => navigate('/app/ai-assistant')}>
            <Sparkles className="h-3.5 w-3.5" /> AI Hearing Prep
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[#C6A56C]" />
              Today&apos;s Cause List ({todaysHearings.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysHearings.map((h) => (
              <div key={h.id} className="rounded-xl border border-[#E7E8EC] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="default">{h.caseNumber}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#101D35]">
                    <Clock className="h-3.5 w-3.5 text-[#C6A56C]" /> {h.time}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#101D35]">{h.caseTitle}</p>
                <p className="text-xs text-[#778196]">
                  {h.court} · {h.courtHall}
                </p>
                <div className="rounded-lg bg-[#F7F5F0] p-2.5 text-xs text-[#202A39]">
                  <strong>Next Action:</strong> {h.nextAction}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Pending Preparation Tasks ({openTasks.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {tasks.map((t) => (
              <div key={t.id} className="flex items-start gap-3 rounded-lg border border-[#E7E8EC] p-3">
                <button
                  type="button"
                  onClick={() => toggleTask(t.id)}
                  className="mt-0.5 cursor-pointer"
                >
                  {t.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#778196]" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium ${t.completed ? 'line-through text-[#778196]' : 'text-[#101D35]'}`}>
                    {t.title}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <PriorityBadge priority={t.priority} />
                    <span className="text-[11px] text-[#778196]">{t.assignee}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
