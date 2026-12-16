import React, { useState } from 'react';
import { CreditCard, IndianRupee, Plus, Receipt, Wallet } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/common/StatCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select } from '@/components/ui/input';
import { Tabs } from '@/components/ui/tabs';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import { monthlyPracticeMetrics } from '@/data/mockData';
import type { ExpenseRecord, PaymentRecord } from '@/types';
import { formatIndianDate, formatINR } from '@/utils/formatters';

interface FinancePageProps {
  defaultTab?: 'overview' | 'payments' | 'expenses';
}

export const FinancePage: React.FC<FinancePageProps> = ({ defaultTab = 'overview' }) => {
  const { cases, clients, payments, expenses, addPayment, addExpense, profile } = useApp();
  const { toast } = useToast();

  const [tab, setTab] = useState<'overview' | 'payments' | 'expenses'>(defaultTab);
  const [receiptModal, setReceiptModal] = useState<PaymentRecord | null>(null);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [expModalOpen, setExpModalOpen] = useState(false);

  // Payment form state
  const [payCaseId, setPayCaseId] = useState(cases[0]?.id ?? '');
  const [payAmount, setPayAmount] = useState('15000');
  const [payMode, setPayMode] = useState<PaymentRecord['mode']>('UPI');
  const [payNotes, setPayNotes] = useState('');

  // Expense form state
  const [expTitle, setExpTitle] = useState('');
  const [expCaseId, setExpCaseId] = useState(cases[0]?.id ?? '');
  const [expCategory, setExpCategory] = useState<ExpenseRecord['category']>('Court Fee & Stamp');
  const [expAmount, setExpAmount] = useState('500');

  const totalAgreed = cases.reduce((s, c) => s + c.agreedFee, 0);
  const totalCollected = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const totalPending = cases.reduce((s, c) => s + Math.max(0, c.agreedFee - c.paidFee), 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const linkedCase = cases.find((c) => c.id === payCaseId);
    const linkedClient = clients.find((cl) => cl.id === linkedCase?.clientId);
    if (!linkedCase) return;

    addPayment({
      id: `pay-${Date.now()}`,
      receiptNumber: `VF-REC-2026-0${payments.length + 45}`,
      clientId: linkedClient?.id ?? '',
      clientName: linkedClient?.fullName ?? linkedCase.petitioner,
      caseId: linkedCase.id,
      caseNumber: linkedCase.caseNumber,
      amount: Number(payAmount) || 0,
      date: new Date().toISOString().slice(0, 10),
      mode: payMode,
      status: 'Paid',
      notes: payNotes || 'Professional fee receipt',
    });
    toast('Payment Recorded', `${formatINR(Number(payAmount))} logged in ledger.`, 'success');
    setPayNotes('');
    setPayModalOpen(false);
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const linkedCase = cases.find((c) => c.id === expCaseId);
    if (!expTitle.trim()) return;

    addExpense({
      id: `exp-${Date.now()}`,
      title: expTitle.trim(),
      caseId: linkedCase?.id,
      caseNumber: linkedCase?.caseNumber,
      category: expCategory,
      amount: Number(expAmount) || 0,
      date: new Date().toISOString().slice(0, 10),
      notes: 'Recorded in chamber expense log.',
    });
    toast('Expense Added', `${expTitle} recorded.`, 'success');
    setExpTitle('');
    setExpModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Chamber Finance & Fee Ledger"
        subtitle="Track retainers, INR fee receipts, pending balances, and court expenses"
        actions={
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => setExpModalOpen(true)}>
              <Plus className="h-3.5 w-3.5" /> Add Expense
            </Button>
            <Button size="sm" onClick={() => setPayModalOpen(true)}>
              <Plus className="h-3.5 w-3.5" /> Record Payment
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Agreed Retainers"
          value={formatINR(totalAgreed)}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          label="Fees Collected"
          value={formatINR(totalCollected)}
          icon={<IndianRupee className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          label="Pending Fees"
          value={formatINR(totalPending)}
          icon={<CreditCard className="h-5 w-5" />}
          accent="amber"
        />
        <StatCard
          label="Chamber Expenses"
          value={formatINR(totalExpenses)}
          icon={<Receipt className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as 'overview' | 'payments' | 'expenses')}
        options={[
          { value: 'overview', label: 'Financial Overview' },
          { value: 'payments', label: 'Payments & Receipts', count: payments.length },
          { value: 'expenses', label: 'Expenses', count: expenses.length },
        ]}
      />

      {tab === 'overview' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Monthly Fee Collection (INR)</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPracticeMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E8EC" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#778196' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#778196' }} />
                  <Tooltip formatter={(v) => formatINR(Number(v))} />
                  <Bar dataKey="feesCollected" name="Collected" fill="#101D35" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle>Case-Wise Pending Fees</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {cases
                .filter((c) => c.agreedFee > c.paidFee)
                .map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-3 text-xs"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="font-semibold text-[#101D35]">{c.caseNumber}</p>
                      <p className="truncate text-[#778196]">{c.petitioner}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold text-amber-700">
                        {formatINR(c.agreedFee - c.paidFee)}
                      </p>
                      <p className="text-[10px] text-[#778196]">
                        of {formatINR(c.agreedFee)}
                      </p>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        </div>
      )}

      {tab === 'payments' && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E7E8EC] bg-[#F7F5F0] text-[#778196]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Receipt #</th>
                  <th className="px-4 py-3 font-semibold">Client &amp; Case</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Mode</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Amount</th>
                  <th className="px-4 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E8EC]">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-semibold text-[#101D35]">{p.receiptNumber}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#101D35]">{p.clientName}</p>
                      <p className="text-[11px] text-[#778196]">{p.caseNumber}</p>
                    </td>
                    <td className="px-4 py-3 text-[#4A5568]">{formatIndianDate(p.date)}</td>
                    <td className="px-4 py-3 text-[#4A5568]">{p.mode}</td>
                    <td className="px-4 py-3">
                      <Badge variant={p.status === 'Paid' ? 'success' : 'warning'}>{p.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-[#101D35]">
                      {formatINR(p.amount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="outline" onClick={() => setReceiptModal(p)}>
                        Receipt
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'expenses' && (
        <Card className="divide-y divide-[#E7E8EC]">
          {expenses.map((exp) => (
            <div key={exp.id} className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center text-xs">
              <div>
                <p className="font-semibold text-[#101D35]">{exp.title}</p>
                <p className="mt-0.5 text-[#778196]">
                  {exp.category} {exp.caseNumber ? `· ${exp.caseNumber}` : ''} ·{' '}
                  {formatIndianDate(exp.date)}
                </p>
              </div>
              <span className="font-semibold text-[#101D35]">{formatINR(exp.amount)}</span>
            </div>
          ))}
        </Card>
      )}

      {/* Receipt Preview Dialog */}
      <Dialog
        open={Boolean(receiptModal)}
        onOpenChange={(open) => !open && setReceiptModal(null)}
        title="Fee Receipt Preview"
        description="Chamber acknowledgment receipt (Phase 1 UI)"
      >
        {receiptModal && (
          <div className="space-y-4 rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-5 text-xs">
            <div className="flex items-start justify-between border-b border-[#E7E8EC] pb-3">
              <div>
                <BrandLogo />
                <p className="mt-2 font-semibold text-[#101D35]">{profile.chamberName}</p>
                <p className="text-[11px] text-[#778196]">{profile.chamberAddress}</p>
              </div>
              <div className="text-right">
                <Badge variant="gold">{receiptModal.receiptNumber}</Badge>
                <p className="mt-1 text-[#778196]">{formatIndianDate(receiptModal.date)}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <p>
                <strong>Received From:</strong> {receiptModal.clientName}
              </p>
              <p>
                <strong>Matter:</strong> {receiptModal.caseNumber}
              </p>
              <p>
                <strong>Payment Mode:</strong> {receiptModal.mode}
              </p>
              <p>
                <strong>Notes:</strong> {receiptModal.notes}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[#E7E8EC] pt-3 text-sm font-semibold text-[#101D35]">
              <span>Amount Received</span>
              <span>{formatINR(receiptModal.amount)}</span>
            </div>
          </div>
        )}
      </Dialog>

      {/* Record Payment Modal */}
      <Dialog open={payModalOpen} onOpenChange={setPayModalOpen} title="Record Client Payment">
        <form onSubmit={handleAddPayment} className="space-y-3.5">
          <div>
            <Label>Case</Label>
            <Select value={payCaseId} onChange={(e) => setPayCaseId(e.target.value)} className="mt-1">
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.caseNumber} — {c.petitioner}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Amount (INR)</Label>
              <Input type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} className="mt-1" required />
            </div>
            <div>
              <Label>Payment Mode</Label>
              <Select value={payMode} onChange={(e) => setPayMode(e.target.value as PaymentRecord['mode'])} className="mt-1">
                <option value="UPI">UPI</option>
                <option value="Bank Transfer (NEFT/IMPS)">Bank Transfer (NEFT/IMPS)</option>
                <option value="Cheque">Cheque</option>
                <option value="Cash">Cash</option>
              </Select>
            </div>
          </div>
          <div>
            <Label>Notes</Label>
            <Input value={payNotes} onChange={(e) => setPayNotes(e.target.value)} placeholder="e.g. Appearance fee" className="mt-1" />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E8EC]">
            <Button type="button" variant="outline" onClick={() => setPayModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Receipt</Button>
          </div>
        </form>
      </Dialog>

      {/* Add Expense Modal */}
      <Dialog open={expModalOpen} onOpenChange={setExpModalOpen} title="Record Chamber Expense">
        <form onSubmit={handleAddExpense} className="space-y-3.5">
          <div>
            <Label>Expense Title</Label>
            <Input value={expTitle} onChange={(e) => setExpTitle(e.target.value)} placeholder="e.g. Court stamp & copying fee" className="mt-1" required />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Category</Label>
              <Select value={expCategory} onChange={(e) => setExpCategory(e.target.value as ExpenseRecord['category'])} className="mt-1">
                <option value="Court Fee & Stamp">Court Fee &amp; Stamp</option>
                <option value="Clerk & Filing">Clerk &amp; Filing</option>
                <option value="Photocopy & Typing">Photocopy &amp; Typing</option>
                <option value="Travel">Travel</option>
                <option value="Office Utility">Office Utility</option>
              </Select>
            </div>
            <div>
              <Label>Amount (INR)</Label>
              <Input type="number" value={expAmount} onChange={(e) => setExpAmount(e.target.value)} className="mt-1" required />
            </div>
          </div>
          <div>
            <Label>Linked Case</Label>
            <Select value={expCaseId} onChange={(e) => setExpCaseId(e.target.value)} className="mt-1">
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.caseNumber}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E8EC]">
            <Button type="button" variant="outline" onClick={() => setExpModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Expense</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
