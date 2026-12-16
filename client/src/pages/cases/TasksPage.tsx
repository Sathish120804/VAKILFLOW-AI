import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { PriorityBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select } from '@/components/ui/input';
import { Tabs } from '@/components/ui/tabs';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import type { PriorityLevel } from '@/types';
import { formatIndianDate } from '@/utils/formatters';

export const TasksPage: React.FC = () => {
  const { tasks, cases, teamMembers, addTask, toggleTask } = useApp();
  const { toast } = useToast();
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [caseId, setCaseId] = useState(cases[0]?.id ?? '');
  const [dueDate, setDueDate] = useState('2026-12-18');
  const [priority, setPriority] = useState<PriorityLevel>('Medium');
  const [assignee, setAssignee] = useState(teamMembers[0]?.name ?? 'Adv. Karthikeyan Sundaram');

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'open') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const selectedCase = cases.find((c) => c.id === caseId);
    addTask({
      id: `tsk-${Date.now()}`,
      title: title.trim(),
      caseId: selectedCase?.id,
      caseNumber: selectedCase?.caseNumber,
      dueDate,
      priority,
      completed: false,
      assignee,
    });
    toast('Task Created', 'Added to chamber task list.', 'success');
    setTitle('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Chamber Tasks"
        subtitle="Track brief preparation, certified copy applications, and clerk follow-ups"
        actions={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> New Task
          </Button>
        }
      />

      <Tabs
        value={filter}
        onValueChange={setFilter}
        options={[
          { value: 'all', label: 'All Tasks', count: tasks.length },
          { value: 'open', label: 'Pending', count: tasks.filter((t) => !t.completed).length },
          { value: 'done', label: 'Completed', count: tasks.filter((t) => t.completed).length },
        ]}
      />

      <Card className="divide-y divide-[#E7E8EC]">
        {visibleTasks.map((t) => (
          <div key={t.id} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => toggleTask(t.id)}
                className="mt-0.5 cursor-pointer"
                aria-label={`Toggle ${t.title}`}
              >
                {t.completed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Circle className="h-4 w-4 text-[#778196]" />
                )}
              </button>
              <div>
                <p className={`text-sm font-medium ${t.completed ? 'line-through text-[#778196]' : 'text-[#101D35]'}`}>
                  {t.title}
                </p>
                <p className="mt-0.5 text-xs text-[#778196]">
                  {t.caseNumber ? `${t.caseNumber} · ` : ''}Assigned to {t.assignee} · Due{' '}
                  {formatIndianDate(t.dueDate)}
                </p>
              </div>
            </div>
            <PriorityBadge priority={t.priority} />
          </div>
        ))}
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen} title="Add Chamber Task">
        <form onSubmit={handleCreate} className="space-y-3.5">
          <div>
            <Label>Task Description</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. File vakalatnama in O.S. 508/2025"
              className="mt-1"
              required
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Linked Case</Label>
              <Select value={caseId} onChange={(e) => setCaseId(e.target.value)} className="mt-1">
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.caseNumber}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Due Date</Label>
              <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Priority</Label>
              <Select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="mt-1"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </Select>
            </div>
            <div>
              <Label>Assignee</Label>
              <Select value={assignee} onChange={(e) => setAssignee(e.target.value)} className="mt-1">
                {teamMembers.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E8EC]">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Task</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
