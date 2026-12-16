import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bell, CalendarDays, Clock, MapPin, Plus } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { Tabs } from '@/components/ui/tabs';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import type { HearingItem } from '@/types';
import { formatIndianDate } from '@/utils/formatters';

const calendarDaysDec2026 = Array.from({ length: 31 }, (_, i) => {
  const day = i + 1;
  const dateStr = `2026-12-${String(day).padStart(2, '0')}`;
  return { day, dateStr };
});

export const HearingsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hearings, cases, addHearing, updateHearing } = useApp();
  const { toast } = useToast();

  const [view, setView] = useState<'monthly' | 'weekly' | 'daily'>('monthly');
  const [selectedDate, setSelectedDate] = useState('2026-12-16');
  const [selectedHearingId, setSelectedHearingId] = useState<string>(hearings[0]?.id ?? '');

  const modalOpen = searchParams.get('new') === '1';
  const setModalOpen = (open: boolean) => {
    if (open) setSearchParams({ new: '1' });
    else setSearchParams({});
  };

  // Schedule form state
  const [caseId, setCaseId] = useState(cases[0]?.id ?? '');
  const [date, setDate] = useState('2026-12-21');
  const [time, setTime] = useState('10:30 AM');
  const [courtHall, setCourtHall] = useState('Court Hall No. 2');
  const [purpose, setPurpose] = useState('');
  const [notes, setNotes] = useState('');
  const [nextAction, setNextAction] = useState('');

  const selectedHearing = useMemo(
    () => hearings.find((h) => h.id === selectedHearingId) ?? hearings[0],
    [hearings, selectedHearingId]
  );

  const upcomingHearings = hearings.filter((h) => h.status === 'Upcoming');
  const pastHearings = hearings.filter((h) => h.status !== 'Upcoming');

  const weeklyDates = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19'];

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const linkedCase = cases.find((c) => c.id === caseId);
    if (!linkedCase || !purpose.trim()) return;
    const created: HearingItem = {
      id: `hr-${Date.now()}`,
      caseId: linkedCase.id,
      caseTitle: linkedCase.caseTitle,
      caseNumber: linkedCase.caseNumber,
      court: linkedCase.court,
      courtHall,
      date,
      time,
      purpose: purpose.trim(),
      notes: notes.trim() || 'Prepared for court sitting.',
      nextAction: nextAction.trim() || 'Review cause list & brief',
      status: 'Upcoming',
      reminderEnabled: true,
      reminderChannel: 'SMS & In-App',
    };
    addHearing(created);
    setSelectedHearingId(created.id);
    setSelectedDate(date);
    setPurpose('');
    setNotes('');
    setNextAction('');
    setModalOpen(false);
    toast('Hearing Scheduled', `${linkedCase.caseNumber} added to ${formatIndianDate(date)}.`, 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hearings & Court Diary"
        subtitle="December 2026 cause list, weekly court schedule, and reminder preferences"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Tabs
              value={view}
              onValueChange={(v) => setView(v as 'monthly' | 'weekly' | 'daily')}
              options={[
                { value: 'monthly', label: 'Monthly' },
                { value: 'weekly', label: 'Weekly' },
                { value: 'daily', label: 'Daily Agenda' },
              ]}
            />
            <Button size="sm" onClick={() => setModalOpen(true)}>
              <Plus className="h-3.5 w-3.5" /> Schedule Hearing
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {view === 'monthly' && (
            <Card className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#101D35]">December 2026</h2>
                <span className="text-xs text-[#778196]">Click a date to filter daily agenda</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#778196] mb-2">
                {['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {calendarDaysDec2026.map(({ day, dateStr }) => {
                  const dayHearings = hearings.filter((h) => h.date === dateStr);
                  const isSelected = selectedDate === dateStr;
                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => {
                        setSelectedDate(dateStr);
                        if (dayHearings[0]) setSelectedHearingId(dayHearings[0].id);
                      }}
                      className={`min-h-[68px] rounded-lg border p-1.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#101D35] bg-[#101D35] text-white'
                          : 'border-[#E7E8EC] bg-white hover:border-[#C6A56C]'
                      }`}
                    >
                      <span className="text-[11px] font-semibold">{day}</span>
                      <div className="mt-1 space-y-1">
                        {dayHearings.slice(0, 2).map((h) => (
                          <div
                            key={h.id}
                            className={`truncate rounded px-1 py-0.5 text-[10px] ${
                              isSelected
                                ? 'bg-[#C6A56C] text-[#101D35] font-medium'
                                : 'bg-[#F5EFE2] text-[#7D5F2B]'
                            }`}
                          >
                            {h.caseNumber}
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          )}

          {view === 'weekly' && (
            <Card className="p-5 space-y-3">
              <h2 className="text-sm font-semibold text-[#101D35]">
                Week of 14 Dec – 19 Dec 2026
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {weeklyDates.map((d) => {
                  const list = hearings.filter((h) => h.date === d);
                  return (
                    <div key={d} className="rounded-xl border border-[#E7E8EC] bg-[#F7F5F0]/60 p-3">
                      <p className="text-xs font-semibold text-[#101D35]">{formatIndianDate(d)}</p>
                      <div className="mt-2 space-y-2">
                        {list.length === 0 ? (
                          <p className="text-[11px] text-[#778196]">No hearings</p>
                        ) : (
                          list.map((h) => (
                            <button
                              key={h.id}
                              type="button"
                              onClick={() => setSelectedHearingId(h.id)}
                              className="w-full rounded-lg border border-[#E7E8EC] bg-white p-2.5 text-left hover:border-[#C6A56C] cursor-pointer"
                            >
                              <p className="text-xs font-semibold text-[#101D35]">{h.caseNumber}</p>
                              <p className="text-[11px] text-[#778196]">
                                {h.time} · {h.purpose}
                              </p>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {view === 'daily' && (
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#101D35]">
                  Daily Agenda — {formatIndianDate(selectedDate)}
                </h2>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-auto"
                />
              </div>
              {hearings.filter((h) => h.date === selectedDate).length === 0 ? (
                <p className="py-6 text-center text-xs text-[#778196]">
                  No hearings scheduled for {formatIndianDate(selectedDate)}.
                </p>
              ) : (
                hearings
                  .filter((h) => h.date === selectedDate)
                  .map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelectedHearingId(h.id)}
                      className="flex w-full items-center justify-between rounded-xl border border-[#E7E8EC] p-4 text-left hover:border-[#C6A56C] cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#101D35]">
                          {h.caseNumber} · {h.caseTitle}
                        </p>
                        <p className="mt-0.5 text-xs text-[#778196]">
                          {h.court} ({h.courtHall}) · {h.purpose}
                        </p>
                      </div>
                      <Badge variant="gold">{h.time}</Badge>
                    </button>
                  ))
              )}
            </Card>
          )}

          {/* Upcoming & Hearing History */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Hearings ({upcomingHearings.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {upcomingHearings.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setSelectedHearingId(h.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      selectedHearing?.id === h.id
                        ? 'border-[#101D35] bg-[#F7F5F0]'
                        : 'border-[#E7E8EC] hover:border-[#C6A56C]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#101D35]">{h.caseNumber}</span>
                      <span className="text-[#778196]">{formatIndianDate(h.date)}</span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#4A5568]">{h.purpose}</p>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hearing History ({pastHearings.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {pastHearings.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setSelectedHearingId(h.id)}
                    className="w-full rounded-lg border border-[#E7E8EC] p-3 text-left hover:border-[#C6A56C] cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#101D35]">{h.caseNumber}</span>
                      <Badge variant="success">{h.status}</Badge>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#778196]">
                      {formatIndianDate(h.date)} · {h.purpose}
                    </p>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Hearing Detail & Reminder Panel */}
        <div className="lg:col-span-4">
          {selectedHearing && (
            <Card className="sticky top-22">
              <CardHeader className="border-b border-[#E7E8EC]">
                <div className="flex items-center justify-between">
                  <Badge variant="default">{selectedHearing.caseNumber}</Badge>
                  <Badge variant={selectedHearing.status === 'Upcoming' ? 'gold' : 'success'}>
                    {selectedHearing.status}
                  </Badge>
                </div>
                <CardTitle className="mt-2">{selectedHearing.caseTitle}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 text-xs">
                <div className="space-y-2 text-[#4A5568]">
                  <p className="flex items-center gap-2">
                    <CalendarDays className="h-3.5 w-3.5 text-[#C6A56C]" />
                    {formatIndianDate(selectedHearing.date)}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#C6A56C]" />
                    {selectedHearing.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A56C]" />
                    {selectedHearing.court} · {selectedHearing.courtHall}
                  </p>
                </div>

                <div className="rounded-lg bg-[#F7F5F0] p-3 space-y-1.5">
                  <p className="font-semibold text-[#101D35]">Purpose: {selectedHearing.purpose}</p>
                  <p className="text-[#4A5568]">{selectedHearing.notes}</p>
                </div>

                <div className="rounded-lg border border-[#E7E8EC] p-3">
                  <p className="text-[11px] font-semibold text-[#778196] uppercase">Next Action</p>
                  <p className="mt-1 text-[#101D35] font-medium">{selectedHearing.nextAction}</p>
                </div>

                {/* Reminder Config */}
                <div className="rounded-lg border border-[#E7E8EC] p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#101D35]">
                      <Bell className="h-3.5 w-3.5 text-[#C6A56C]" /> Hearing Reminder
                    </span>
                    <input
                      type="checkbox"
                      checked={selectedHearing.reminderEnabled}
                      onChange={(e) => {
                        updateHearing(selectedHearing.id, { reminderEnabled: e.target.checked });
                        toast(
                          'Reminder Updated',
                          e.target.checked ? 'Reminder enabled for this hearing.' : 'Reminder paused.',
                          'info'
                        );
                      }}
                    />
                  </div>
                  <Select
                    value={selectedHearing.reminderChannel}
                    onChange={(e) =>
                      updateHearing(selectedHearing.id, {
                        reminderChannel: e.target.value as HearingItem['reminderChannel'],
                      })
                    }
                  >
                    <option value="SMS & In-App">SMS &amp; In-App (Evening Prior)</option>
                    <option value="WhatsApp & Email">WhatsApp &amp; Email (UI Config)</option>
                    <option value="In-App Only">In-App Only</option>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Schedule Hearing Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen} title="Schedule Court Hearing">
        <form onSubmit={handleSchedule} className="space-y-3.5">
          <div>
            <Label>Select Case</Label>
            <Select value={caseId} onChange={(e) => setCaseId(e.target.value)} className="mt-1">
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.caseNumber} — {c.caseTitle}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <Label>Date</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Time</Label>
              <Input value={time} onChange={(e) => setTime(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Court Hall</Label>
              <Input value={courtHall} onChange={(e) => setCourtHall(e.target.value)} className="mt-1" />
            </div>
          </div>
          <div>
            <Label>Purpose of Hearing</Label>
            <Input
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g. Framing of Issues / Arguments"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label>Preparation Notes</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="mt-1" />
          </div>
          <div>
            <Label>Next Action</Label>
            <Input
              value={nextAction}
              onChange={(e) => setNextAction(e.target.value)}
              placeholder="e.g. Carry original exhibits"
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2 border-t border-[#E7E8EC] pt-3">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Schedule Hearing</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
