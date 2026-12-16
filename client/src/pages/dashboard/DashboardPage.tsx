import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  FilePlus2,
  FileText,
  IndianRupee,
  Plus,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/common/StatCard';
import { CaseStatusBadge, PriorityBadge } from '@/components/common/StatusBadge';
import { useApp } from '@/contexts/AppContext';
import { monthlyPracticeMetrics } from '@/data/mockData';
import { formatINR, formatShortDate } from '@/utils/formatters';

const pieColors = ['#101D35', '#C6A56C', '#233B63', '#B08E52', '#4A5568', '#10B981'];

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { cases, clients, hearings, tasks, toggleTask, documents, payments } = useApp();

  const activeCasesCount = cases.filter((c) => c.currentStatus !== 'Disposed').length;
  const upcomingHearings = hearings.filter((h) => h.status === 'Upcoming');
  const todaysHearings = upcomingHearings.filter((h) => h.date === '2026-12-16');
  const pendingFeeTotal = cases.reduce((acc, c) => acc + Math.max(0, c.agreedFee - c.paidFee), 0);

  const statusDistribution = Object.entries(
    cases.reduce<Record<string, number>>((acc, c) => {
      acc[c.currentStatus] = (acc[c.currentStatus] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const recentCollected = payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header + Quick Actions */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[#101D35] sm:text-3xl">
            Good morning, Advocate.
          </h1>
          <p className="mt-0.5 text-sm text-[#778196]">
            Here&apos;s your practice overview for today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => navigate('/app/cases?new=1')}>
            <Plus className="h-3.5 w-3.5" /> Add New Case
          </Button>
          <Button size="sm" variant="outline" onClick={() => navigate('/app/clients?new=1')}>
            <UserPlus className="h-3.5 w-3.5" /> Add Client
          </Button>
          <Button size="sm" variant="outline" onClick={() => navigate('/app/hearings?new=1')}>
            <CalendarDays className="h-3.5 w-3.5" /> Schedule Hearing
          </Button>
          <Button size="sm" variant="outline" onClick={() => navigate('/app/documents?new=1')}>
            <FilePlus2 className="h-3.5 w-3.5" /> Upload Document
          </Button>
          <Button size="sm" variant="secondary" onClick={() => navigate('/app/ai-assistant')}>
            <Sparkles className="h-3.5 w-3.5" /> Open AI Assistant
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Cases"
          value={activeCasesCount}
          hint={`${cases.length} total matters in docket`}
          icon={<Briefcase className="h-5 w-5" />}
          accent="navy"
          onClick={() => navigate('/app/cases')}
        />
        <StatCard
          label="Total Clients"
          value={clients.length}
          hint="Individual & MSME retainers"
          icon={<Users className="h-5 w-5" />}
          accent="gold"
          onClick={() => navigate('/app/clients')}
        />
        <StatCard
          label="Upcoming Hearings"
          value={upcomingHearings.length}
          hint={`${todaysHearings.length} scheduled for today`}
          icon={<CalendarDays className="h-5 w-5" />}
          accent="amber"
          onClick={() => navigate('/app/hearings')}
        />
        <StatCard
          label="Pending Payments"
          value={formatINR(pendingFeeTotal)}
          hint={`${formatINR(recentCollected)} collected recently`}
          icon={<IndianRupee className="h-5 w-5" />}
          accent="emerald"
          onClick={() => navigate('/app/finance')}
        />
      </div>

      {/* Today's Hearings + My Tasks */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Today&apos;s Hearings</CardTitle>
              <CardDescription>Wednesday, 16 Dec 2026 — Cause list readiness</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/app/hearings')}>
              Full Calendar
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysHearings.length === 0 ? (
              <p className="text-xs text-[#778196] py-4">No hearings listed for today.</p>
            ) : (
              todaysHearings.map((h) => (
                <div
                  key={h.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#E7E8EC] bg-[#F7F5F0]/60 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="default">{h.caseNumber}</Badge>
                      <span className="text-xs font-medium text-[#778196]">
                        {h.court} · {h.courtHall}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#101D35]">{h.caseTitle}</p>
                    <p className="text-xs text-[#4A5568]">Purpose: {h.purpose}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#101D35]">
                        <Clock className="h-3.5 w-3.5 text-[#C6A56C]" /> {h.time}
                      </p>
                      <p className="text-[11px] text-[#778196]">{h.reminderChannel}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/app/cases/${h.caseId}`)}
                    >
                      Brief
                    </Button>
                  </div>
                </div>
              ))
            )}

            <div className="pt-2 border-t border-[#E7E8EC]">
              <p className="mb-2 text-xs font-semibold text-[#101D35]">Upcoming Calendar</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {upcomingHearings
                  .filter((h) => h.date !== '2026-12-16')
                  .slice(0, 2)
                  .map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => navigate('/app/hearings')}
                      className="rounded-lg border border-[#E7E8EC] p-3 text-left hover:border-[#C6A56C] cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#101D35]">{h.caseNumber}</span>
                        <span className="text-[#778196]">{formatShortDate(h.date)}</span>
                      </div>
                      <p className="mt-1 truncate text-xs text-[#4A5568]">{h.purpose}</p>
                    </button>
                  ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Tasks</CardTitle>
              <CardDescription>Chamber preparation &amp; clerk follow-ups</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/app/tasks')}>
              View All
            </Button>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start gap-3 rounded-lg border border-[#E7E8EC] p-3"
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="mt-0.5 text-[#101D35] cursor-pointer"
                  aria-label={`Mark ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#778196]" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-medium ${
                      task.completed ? 'line-through text-[#778196]' : 'text-[#202A39]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    {task.caseNumber && (
                      <span className="text-[11px] text-[#778196]">{task.caseNumber}</span>
                    )}
                    <PriorityBadge priority={task.priority} />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Case Status Distribution</CardTitle>
            <CardDescription>Current docket breakdown by stage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={78}
                    paddingAngle={2}
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {statusDistribution.map((item, idx) => (
                <span key={item.name} className="inline-flex items-center gap-1.5 text-[11px] text-[#4A5568]">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: pieColors[idx % pieColors.length] }}
                  />
                  {item.name} ({item.value})
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Monthly Case Activity</CardTitle>
            <CardDescription>Hearings attended vs. new filings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPracticeMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E8EC" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#778196' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#778196' }} />
                  <Tooltip />
                  <Bar dataKey="hearings" name="Hearings" fill="#101D35" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="casesAdded" name="New Cases" fill="#C6A56C" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Monthly Fee Collection (INR)</CardTitle>
            <CardDescription>Chamber fee receipts over 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPracticeMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E8EC" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#778196' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#778196' }} />
                  <Tooltip formatter={(v) => formatINR(Number(v))} />
                  <Bar dataKey="feesCollected" name="Collected" fill="#182A4A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Case Activity + Recent Documents + Financial Overview */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Case Activity</CardTitle>
              <CardDescription>Latest stage updates across your docket</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/app/cases')}>
              All Cases
            </Button>
          </CardHeader>
          <CardContent className="divide-y divide-[#E7E8EC]">
            {cases.slice(0, 4).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(`/app/cases/${c.id}`)}
                className="flex w-full items-center justify-between gap-3 py-3 text-left hover:bg-[#F7F5F0]/50 px-1 rounded cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#101D35]">{c.caseTitle}</p>
                  <p className="mt-0.5 text-[11px] text-[#778196]">
                    {c.caseNumber} · {c.court}
                  </p>
                </div>
                <CaseStatusBadge status={c.currentStatus} />
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Documents &amp; Financial Summary</CardTitle>
              <CardDescription>Latest vault uploads and chamber fee status</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/app/documents')}>
              Vault
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {documents.slice(0, 3).map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#E7E8EC] p-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 text-[#101D35]" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#101D35]">{doc.fileName}</p>
                    <p className="text-[11px] text-[#778196]">
                      {doc.caseNumber} · {doc.category} · {doc.pageCount} pages
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{doc.fileSize}</Badge>
              </div>
            ))}

            <div className="flex items-center justify-between rounded-xl bg-[#101D35] p-4 text-white">
              <div>
                <p className="text-[11px] text-slate-300">Total Collected (Sample Ledger)</p>
                <p className="text-lg font-semibold text-[#C6A56C]">{formatINR(recentCollected)}</p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => navigate('/app/finance')}>
                Open Finance
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
