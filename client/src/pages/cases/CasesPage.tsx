import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Briefcase,
  LayoutGrid,
  List,
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { CaseStatusBadge } from '@/components/common/StatusBadge';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import type { CaseCategory, CaseStatus } from '@/types';
import { formatIndianDate, formatINR } from '@/utils/formatters';

const caseSchema = z.object({
  caseTitle: z.string().min(4, 'Case title is required'),
  caseNumber: z.string().min(3, 'Case number is required'),
  caseYear: z.coerce.number().min(1950).max(2030),
  cnrNumber: z.string().min(6, 'CNR number is required'),
  court: z.string().min(3, 'Court name is required'),
  district: z.string().min(2, 'District is required'),
  caseCategory: z.string(),
  caseType: z.string().min(2, 'Case type is required'),
  petitioner: z.string().min(2, 'Petitioner is required'),
  respondent: z.string().min(2, 'Respondent is required'),
  opposingAdvocate: z.string().min(2, 'Opposing advocate name is required'),
  filingDate: z.string().min(4, 'Filing date is required'),
  currentStatus: z.string(),
  nextHearingDate: z.string().min(4, 'Next hearing date is required'),
  clientId: z.string().min(1, 'Select a client'),
  agreedFee: z.coerce.number().min(0),
  summary: z.string().optional(),
});

type CaseFormValues = z.infer<typeof caseSchema>;

const PAGE_SIZE = 5;

export const CasesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { cases, clients, addCase } = useApp();
  const { toast } = useToast();

  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'nextHearing' | 'newest' | 'title'>('nextHearing');
  const [page, setPage] = useState(1);

  const modalOpen = searchParams.get('new') === '1';
  const setModalOpen = (open: boolean) => {
    if (open) setSearchParams({ new: '1' });
    else setSearchParams({});
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CaseFormValues>({
    resolver: zodResolver(caseSchema) as never,
    defaultValues: {
      caseYear: 2026,
      caseCategory: 'Civil',
      currentStatus: 'Active',
      filingDate: '2026-12-16',
      nextHearingDate: '2026-12-23',
      district: 'Coimbatore',
      agreedFee: 35000,
      clientId: clients[0]?.id ?? '',
    },
  });

  const filteredCases = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = cases.filter((c) => {
      const matchesSearch =
        !q ||
        c.caseTitle.toLowerCase().includes(q) ||
        c.caseNumber.toLowerCase().includes(q) ||
        c.cnrNumber.toLowerCase().includes(q) ||
        c.court.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || c.currentStatus === statusFilter;
      const matchesCategory = categoryFilter === 'All' || c.caseCategory === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') return a.caseTitle.localeCompare(b.caseTitle);
      if (sortBy === 'newest') return b.filingDate.localeCompare(a.filingDate);
      return a.nextHearingDate.localeCompare(b.nextHearingDate);
    });
  }, [cases, search, statusFilter, categoryFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCases.length / PAGE_SIZE));
  const paginated = filteredCases.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const onCreateCase = (values: CaseFormValues) => {
    addCase({
      id: `case-${Date.now()}`,
      caseTitle: values.caseTitle,
      caseNumber: values.caseNumber,
      caseYear: values.caseYear,
      cnrNumber: values.cnrNumber,
      court: values.court,
      district: values.district,
      state: 'Tamil Nadu',
      caseCategory: values.caseCategory as CaseCategory,
      caseType: values.caseType,
      petitioner: values.petitioner,
      respondent: values.respondent,
      opposingAdvocate: values.opposingAdvocate,
      filingDate: values.filingDate,
      currentStatus: values.currentStatus as CaseStatus,
      nextHearingDate: values.nextHearingDate,
      clientId: values.clientId,
      agreedFee: values.agreedFee,
      paidFee: 0,
      summary: values.summary || 'New matter added to chamber docket.',
      timeline: [
        {
          id: `tl-${Date.now()}`,
          date: values.filingDate,
          title: 'Case Registered in VakilFlow',
          description: `Entered into docket for ${values.court}.`,
          actor: 'Adv. Karthikeyan Sundaram',
        },
      ],
      notes: [],
    });
    toast('Case Added', `${values.caseNumber} has been added to your docket.`, 'success');
    reset();
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cases & Docket"
        subtitle="Manage active suits, criminal petitions, writs, and district court appearances"
        actions={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> Add New Case
          </Button>
        }
      />

      {/* Filter Toolbar */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778196]" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by title, case number, CNR, or court..."
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-auto min-w-[140px]"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Argue / Hearing">Argue / Hearing</option>
              <option value="Evidence Stage">Evidence Stage</option>
              <option value="Judgment Reserved">Judgment Reserved</option>
              <option value="Pending Filing">Pending Filing</option>
              <option value="Disposed">Disposed</option>
            </Select>

            <Select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              className="w-auto min-w-[140px]"
            >
              <option value="All">All Categories</option>
              <option value="Civil">Civil</option>
              <option value="Criminal">Criminal</option>
              <option value="Commercial">Commercial</option>
              <option value="Property">Property</option>
              <option value="Family">Family</option>
              <option value="Writ / Constitutional">Writ / Constitutional</option>
            </Select>

            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'nextHearing' | 'newest' | 'title')}
              className="w-auto min-w-[150px]"
            >
              <option value="nextHearing">Sort: Next Hearing</option>
              <option value="newest">Sort: Filing Date</option>
              <option value="title">Sort: Case Title</option>
            </Select>

            <div className="inline-flex rounded-lg border border-[#E7E8EC] p-0.5 bg-[#F7F5F0]">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`rounded-md p-1.5 cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-[#101D35] shadow-xs' : 'text-[#778196]'
                }`}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`rounded-md p-1.5 cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white text-[#101D35] shadow-xs' : 'text-[#778196]'
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {paginated.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-5 w-5" />}
          title="No matching cases found"
          description="Try clearing your search or status filters, or add a new case to your docket."
          action={
            <Button
              size="sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
                setCategoryFilter('All');
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : viewMode === 'list' ? (
        <>
          {/* Desktop Table */}
          <Card className="hidden md:block overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E7E8EC] bg-[#F7F5F0] text-[#778196]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Case &amp; CNR</th>
                    <th className="px-4 py-3 font-semibold">Court &amp; District</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Next Hearing</th>
                    <th className="px-4 py-3 font-semibold text-right">Fee Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E8EC]">
                  {paginated.map((c) => (
                    <tr
                      key={c.id}
                      onClick={() => navigate(`/app/cases/${c.id}`)}
                      className="hover:bg-[#F7F5F0]/60 cursor-pointer"
                    >
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-[#101D35]">{c.caseTitle}</p>
                        <p className="mt-0.5 text-[11px] text-[#778196]">
                          {c.caseNumber} · CNR: {c.cnrNumber}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-[#4A5568]">
                        <p>{c.court}</p>
                        <p className="text-[11px] text-[#778196]">{c.district}</p>
                      </td>
                      <td className="px-4 py-3.5 text-[#4A5568]">{c.caseCategory}</td>
                      <td className="px-4 py-3.5">
                        <CaseStatusBadge status={c.currentStatus} />
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#101D35]">
                        {formatIndianDate(c.nextHearingDate)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-medium text-[#101D35]">
                        {formatINR(Math.max(0, c.agreedFee - c.paidFee))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {paginated.map((c) => (
              <Card
                key={c.id}
                onClick={() => navigate(`/app/cases/${c.id}`)}
                className="p-4 space-y-2 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-[#101D35]">{c.caseNumber}</span>
                  <CaseStatusBadge status={c.currentStatus} />
                </div>
                <p className="text-sm font-semibold text-[#101D35]">{c.caseTitle}</p>
                <p className="text-xs text-[#778196]">{c.court}</p>
                <div className="flex items-center justify-between pt-2 border-t border-[#E7E8EC] text-xs">
                  <span>Next: {formatIndianDate(c.nextHearingDate)}</span>
                  <span className="font-semibold text-[#101D35]">
                    Due: {formatINR(Math.max(0, c.agreedFee - c.paidFee))}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((c) => (
            <Card
              key={c.id}
              onClick={() => navigate(`/app/cases/${c.id}`)}
              className="p-5 space-y-3 cursor-pointer hover:border-[#C6A56C]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#101D35]">{c.caseNumber}</span>
                <CaseStatusBadge status={c.currentStatus} />
              </div>
              <h3 className="text-sm font-semibold text-[#101D35] line-clamp-2">{c.caseTitle}</h3>
              <p className="text-xs text-[#778196]">{c.court}</p>
              <div className="flex items-center justify-between border-t border-[#E7E8EC] pt-3 text-xs">
                <span className="text-[#778196]">Next: {formatIndianDate(c.nextHearingDate)}</span>
                <span className="font-medium text-[#101D35]">{c.caseCategory}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {filteredCases.length > PAGE_SIZE && (
        <div className="flex items-center justify-between text-xs text-[#778196]">
          <span>
            Showing {(page - 1) * PAGE_SIZE + 1}–
            {Math.min(page * PAGE_SIZE, filteredCases.length)} of {filteredCases.length} cases
          </span>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Add Case Modal */}
      <Dialog
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Add New Case to Docket"
        description="Enter court, party, and CNR details (saved to local Phase 1 state)"
        maxWidth="2xl"
      >
        <form onSubmit={handleSubmit(onCreateCase)} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label>Case Title</Label>
              <Input placeholder="e.g. Sundaram Traders vs. Kaveri Exports" className="mt-1" {...register('caseTitle')} />
              {errors.caseTitle && <p className="mt-1 text-xs text-rose-600">{errors.caseTitle.message}</p>}
            </div>

            <div>
              <Label>Case Number</Label>
              <Input placeholder="O.S. No. 312/2026" className="mt-1" {...register('caseNumber')} />
              {errors.caseNumber && <p className="mt-1 text-xs text-rose-600">{errors.caseNumber.message}</p>}
            </div>

            <div>
              <Label>Case Year</Label>
              <Input type="number" className="mt-1" {...register('caseYear')} />
            </div>

            <div>
              <Label>CNR Number</Label>
              <Input placeholder="TNCO01-005120-2026" className="mt-1" {...register('cnrNumber')} />
              {errors.cnrNumber && <p className="mt-1 text-xs text-rose-600">{errors.cnrNumber.message}</p>}
            </div>

            <div>
              <Label>Client</Label>
              <Select className="mt-1" {...register('clientId')}>
                {clients.map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.fullName}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label>Court</Label>
              <Input placeholder="Principal District Court, Coimbatore" className="mt-1" {...register('court')} />
              {errors.court && <p className="mt-1 text-xs text-rose-600">{errors.court.message}</p>}
            </div>

            <div>
              <Label>District</Label>
              <Input placeholder="Coimbatore" className="mt-1" {...register('district')} />
            </div>

            <div>
              <Label>Case Category</Label>
              <Select className="mt-1" {...register('caseCategory')}>
                <option value="Civil">Civil</option>
                <option value="Criminal">Criminal</option>
                <option value="Commercial">Commercial</option>
                <option value="Property">Property</option>
                <option value="Family">Family</option>
                <option value="Writ / Constitutional">Writ / Constitutional</option>
                <option value="Motor Accident (MACT)">Motor Accident (MACT)</option>
                <option value="Consumer">Consumer</option>
              </Select>
            </div>

            <div>
              <Label>Case Type</Label>
              <Input placeholder="Original Suit / Bail / Writ" className="mt-1" {...register('caseType')} />
              {errors.caseType && <p className="mt-1 text-xs text-rose-600">{errors.caseType.message}</p>}
            </div>

            <div>
              <Label>Petitioner / Plaintiff</Label>
              <Input className="mt-1" {...register('petitioner')} />
              {errors.petitioner && <p className="mt-1 text-xs text-rose-600">{errors.petitioner.message}</p>}
            </div>

            <div>
              <Label>Respondent / Defendant</Label>
              <Input className="mt-1" {...register('respondent')} />
              {errors.respondent && <p className="mt-1 text-xs text-rose-600">{errors.respondent.message}</p>}
            </div>

            <div>
              <Label>Opposing Advocate</Label>
              <Input placeholder="Adv. R. Balasubramanian" className="mt-1" {...register('opposingAdvocate')} />
              {errors.opposingAdvocate && (
                <p className="mt-1 text-xs text-rose-600">{errors.opposingAdvocate.message}</p>
              )}
            </div>

            <div>
              <Label>Current Status</Label>
              <Select className="mt-1" {...register('currentStatus')}>
                <option value="Active">Active</option>
                <option value="Argue / Hearing">Argue / Hearing</option>
                <option value="Evidence Stage">Evidence Stage</option>
                <option value="Judgment Reserved">Judgment Reserved</option>
                <option value="Pending Filing">Pending Filing</option>
                <option value="Disposed">Disposed</option>
              </Select>
            </div>

            <div>
              <Label>Filing Date</Label>
              <Input type="date" className="mt-1" {...register('filingDate')} />
            </div>

            <div>
              <Label>Next Hearing Date</Label>
              <Input type="date" className="mt-1" {...register('nextHearingDate')} />
            </div>

            <div>
              <Label>Agreed Fee (INR)</Label>
              <Input type="number" className="mt-1" {...register('agreedFee')} />
            </div>

            <div className="sm:col-span-2">
              <Label>Brief Case Summary</Label>
              <Textarea rows={2} className="mt-1" {...register('summary')} />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E8EC]">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Case</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
