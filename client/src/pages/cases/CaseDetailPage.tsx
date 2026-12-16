import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  FileText,
  Sparkles,
  User,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { CaseStatusBadge, PriorityBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import { formatIndianDate, formatINR } from '@/utils/formatters';

export const CaseDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { cases, clients, hearings, documents, tasks, toggleTask, addCaseNote } = useApp();

  const [tab, setTab] = useState('overview');
  const [noteInput, setNoteInput] = useState('');

  const caseItem = cases.find((c) => c.id === id);

  if (!caseItem) {
    return (
      <div className="space-y-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/app/cases')}>
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Cases
        </Button>
        <Card className="p-8 text-center">
          <p className="text-sm font-semibold text-[#101D35]">Case record not found</p>
        </Card>
      </div>
    );
  }

  const client = clients.find((cl) => cl.id === caseItem.clientId);
  const caseHearings = hearings.filter((h) => h.caseId === caseItem.id);
  const caseDocs = documents.filter((d) => d.caseId === caseItem.id);
  const caseTasks = tasks.filter((t) => t.caseId === caseItem.id);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addCaseNote(caseItem.id, noteInput.trim());
    setNoteInput('');
    toast('Case Note Added', 'Chamber note saved to this matter.', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={[
          { label: 'Cases', onClick: () => navigate('/app/cases') },
          { label: caseItem.caseNumber },
        ]}
        title={caseItem.caseTitle}
        subtitle={`${caseItem.court} · CNR: ${caseItem.cnrNumber}`}
        actions={
          <div className="flex items-center gap-2">
            <CaseStatusBadge status={caseItem.currentStatus} />
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate(`/app/ai-assistant?case=${caseItem.id}`)}
            >
              <Sparkles className="h-3.5 w-3.5" /> Open in AI Assistant
            </Button>
          </div>
        }
      />

      <Tabs
        value={tab}
        onValueChange={setTab}
        options={[
          { value: 'overview', label: 'Overview & Timeline' },
          { value: 'hearings', label: 'Hearing History', count: caseHearings.length },
          { value: 'documents', label: 'Documents', count: caseDocs.length },
          { value: 'notes', label: 'Case Notes', count: caseItem.notes.length },
          { value: 'tasks', label: 'Tasks', count: caseTasks.length },
        ]}
      />

      {tab === 'overview' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-8">
            <CardHeader>
              <CardTitle>Matter Particulars &amp; Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="text-sm leading-relaxed text-[#4A5568]">{caseItem.summary}</p>
              <div className="grid gap-4 rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="text-[#778196]">Petitioner / Plaintiff</span>
                  <p className="mt-0.5 font-semibold text-[#101D35]">{caseItem.petitioner}</p>
                </div>
                <div>
                  <span className="text-[#778196]">Respondent / Defendant</span>
                  <p className="mt-0.5 font-semibold text-[#101D35]">{caseItem.respondent}</p>
                </div>
                <div>
                  <span className="text-[#778196]">Opposing Advocate</span>
                  <p className="mt-0.5 font-semibold text-[#101D35]">{caseItem.opposingAdvocate}</p>
                </div>
                <div>
                  <span className="text-[#778196]">Case Type &amp; Category</span>
                  <p className="mt-0.5 font-semibold text-[#101D35]">
                    {caseItem.caseCategory} · {caseItem.caseType}
                  </p>
                </div>
                <div>
                  <span className="text-[#778196]">Filing Date</span>
                  <p className="mt-0.5 font-semibold text-[#101D35]">
                    {formatIndianDate(caseItem.filingDate)}
                  </p>
                </div>
                <div>
                  <span className="text-[#778196]">Next Hearing Date</span>
                  <p className="mt-0.5 font-semibold text-[#101D35]">
                    {formatIndianDate(caseItem.nextHearingDate)}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#778196] uppercase">
                  Case Timeline
                </h4>
                {caseItem.timeline.length === 0 ? (
                  <p className="text-xs text-[#778196]">No timeline entries recorded yet.</p>
                ) : (
                  <div className="space-y-3 border-l-2 border-[#E7E8EC] pl-4">
                    {caseItem.timeline.map((ev) => (
                      <div key={ev.id} className="relative">
                        <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-[#C6A56C]" />
                        <p className="text-xs font-semibold text-[#101D35]">{ev.title}</p>
                        <p className="text-[11px] text-[#778196]">
                          {formatIndianDate(ev.date)} · {ev.actor}
                        </p>
                        <p className="mt-1 text-xs text-[#4A5568]">{ev.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 lg:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#C6A56C]" /> Associated Client
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {client ? (
                  <>
                    <p className="text-sm font-semibold text-[#101D35]">{client.fullName}</p>
                    <p className="text-[#778196]">{client.mobile}</p>
                    <p className="text-[#778196]">{client.email}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-2 w-full"
                      onClick={() => navigate(`/app/clients/${client.id}`)}
                    >
                      View Client Profile
                    </Button>
                  </>
                ) : (
                  <p className="text-[#778196]">No client linked.</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fee Summary (INR)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#778196]">Agreed Fee</span>
                  <span className="font-semibold text-[#101D35]">{formatINR(caseItem.agreedFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#778196]">Received</span>
                  <span className="font-semibold text-emerald-700">{formatINR(caseItem.paidFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E7E8EC] pt-2">
                  <span className="text-[#778196]">Balance Pending</span>
                  <span className="font-semibold text-[#101D35]">
                    {formatINR(Math.max(0, caseItem.agreedFee - caseItem.paidFee))}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {tab === 'hearings' && (
        <Card className="p-5 space-y-3">
          {caseHearings.length === 0 ? (
            <p className="text-xs text-[#778196]">No hearings logged for this matter.</p>
          ) : (
            caseHearings.map((h) => (
              <div key={h.id} className="flex flex-col justify-between gap-2 rounded-lg border border-[#E7E8EC] p-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[#C6A56C]" />
                    <span className="text-xs font-semibold text-[#101D35]">
                      {formatIndianDate(h.date)} at {h.time}
                    </span>
                    <Badge variant={h.status === 'Upcoming' ? 'gold' : 'success'}>{h.status}</Badge>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#202A39]">{h.purpose}</p>
                  <p className="mt-0.5 text-[11px] text-[#778196]">{h.notes}</p>
                </div>
              </div>
            ))
          )}
        </Card>
      )}

      {tab === 'documents' && (
        <Card className="p-5 space-y-3">
          {caseDocs.length === 0 ? (
            <p className="text-xs text-[#778196]">No documents uploaded for this case yet.</p>
          ) : (
            caseDocs.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-3">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-[#101D35]" />
                  <div>
                    <p className="text-xs font-semibold text-[#101D35]">{d.fileName}</p>
                    <p className="text-[11px] text-[#778196]">
                      {d.category} · {d.pageCount} pages · Uploaded {formatIndianDate(d.uploadedAt)}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{d.fileSize}</Badge>
              </div>
            ))
          )}
        </Card>
      )}

      {tab === 'notes' && (
        <Card className="p-5 space-y-4">
          <form onSubmit={handleAddNote} className="space-y-2">
            <Textarea
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Add chamber preparation note, citation, or client instruction..."
              rows={3}
            />
            <Button type="submit" size="sm">
              Save Chamber Note
            </Button>
          </form>

          <div className="space-y-2.5 pt-2 border-t border-[#E7E8EC]">
            {caseItem.notes.length === 0 ? (
              <p className="text-xs text-[#778196]">No notes added yet.</p>
            ) : (
              caseItem.notes.map((n) => (
                <div key={n.id} className="rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-3 text-xs">
                  <p className="text-[#202A39]">{n.content}</p>
                  <p className="mt-1 text-[11px] text-[#778196]">
                    {n.author} · {formatIndianDate(n.createdAt)}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>
      )}

      {tab === 'tasks' && (
        <Card className="p-5 space-y-2.5">
          {caseTasks.length === 0 ? (
            <p className="text-xs text-[#778196]">No tasks assigned to this case.</p>
          ) : (
            caseTasks.map((t) => (
              <div key={t.id} className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-3">
                <div className="flex items-center gap-2.5">
                  <button type="button" onClick={() => toggleTask(t.id)} className="cursor-pointer">
                    {t.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#778196]" />
                    )}
                  </button>
                  <span className={`text-xs ${t.completed ? 'line-through text-[#778196]' : 'text-[#101D35]'}`}>
                    {t.title}
                  </span>
                </div>
                <PriorityBadge priority={t.priority} />
              </div>
            ))
          )}
        </Card>
      )}
    </div>
  );
};
