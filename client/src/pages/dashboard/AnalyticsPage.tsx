import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/common/StatCard';
import { useApp } from '@/contexts/AppContext';
import { monthlyPracticeMetrics } from '@/data/mockData';
import { formatINR } from '@/utils/formatters';
import { Briefcase, CalendarDays, IndianRupee, TrendingUp } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const { cases, payments } = useApp();
  const totalAgreed = cases.reduce((sum, c) => sum + c.agreedFee, 0);
  const totalCollected = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Practice Analytics"
        subtitle="Chamber workload, court appearance volume, and fee realisation (Sample Data)"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Docket" value={cases.length} icon={<Briefcase className="h-5 w-5" />} />
        <StatCard
          label="Hearings (6M)"
          value={monthlyPracticeMetrics.reduce((s, m) => s + m.hearings, 0)}
          icon={<CalendarDays className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Agreed Retainers"
          value={formatINR(totalAgreed)}
          icon={<TrendingUp className="h-5 w-5" />}
          accent="amber"
        />
        <StatCard
          label="Collected Receipts"
          value={formatINR(totalCollected)}
          icon={<IndianRupee className="h-5 w-5" />}
          accent="emerald"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hearings &amp; New Cases Trend</CardTitle>
            <CardDescription>Monthly courtroom appearances across districts</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyPracticeMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E8EC" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#778196' }} />
                <YAxis tick={{ fontSize: 11, fill: '#778196' }} />
                <Tooltip />
                <Line type="monotone" dataKey="hearings" stroke="#101D35" strokeWidth={2.5} />
                <Line type="monotone" dataKey="casesAdded" stroke="#C6A56C" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Fee Collection (INR)</CardTitle>
            <CardDescription>Six-month chamber fee realisation</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyPracticeMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E8EC" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#778196' }} />
                <YAxis tick={{ fontSize: 11, fill: '#778196' }} />
                <Tooltip formatter={(v) => formatINR(Number(v))} />
                <Bar dataKey="feesCollected" fill="#101D35" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
