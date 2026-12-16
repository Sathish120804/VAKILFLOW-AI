import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, Phone, Plus, Search, Users } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import { formatINR } from '@/utils/formatters';

const clientSchema = z.object({
  fullName: z.string().min(2, 'Client name is required'),
  clientType: z.enum(['Individual', 'Business / MSME', 'Trust / Society']),
  mobile: z.string().min(10, 'Mobile number is required'),
  email: z.string().email('Valid email is required'),
  city: z.string().min(2, 'City is required'),
  district: z.string().min(2, 'District is required'),
  address: z.string().min(4, 'Address is required'),
  notes: z.string().optional(),
});

type ClientFormValues = z.infer<typeof clientSchema>;

export const ClientsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { clients, cases, addClient } = useApp();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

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
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      clientType: 'Individual',
      city: 'Coimbatore',
      district: 'Coimbatore',
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      const matchQ =
        !q ||
        c.fullName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.mobile.includes(q);
      const matchType = typeFilter === 'All' || c.clientType === typeFilter;
      return matchQ && matchType;
    });
  }, [clients, search, typeFilter]);

  const onCreate = (values: ClientFormValues) => {
    addClient({
      id: `cli-${Date.now()}`,
      ...values,
      notes: values.notes || '',
      createdAt: new Date().toISOString().slice(0, 10),
      consultations: [],
    });
    toast('Client Added', `${values.fullName} added to client directory.`, 'success');
    reset();
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Client Directory"
        subtitle="Manage individual and MSME clients, contact details, and linked matters"
        actions={
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> Add Client
          </Button>
        }
      />

      <Card className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778196]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clients by name, city, or mobile..."
            className="pl-9"
          />
        </div>
        <Select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="w-auto min-w-[160px]"
        >
          <option value="All">All Client Types</option>
          <option value="Individual">Individual</option>
          <option value="Business / MSME">Business / MSME</option>
          <option value="Trust / Society">Trust / Society</option>
        </Select>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="h-5 w-5" />}
          title="No clients match your search"
          description="Try a different name or add a new client to your chamber directory."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((cl) => {
            const clientCases = cases.filter((c) => c.clientId === cl.id);
            const pendingBalance = clientCases.reduce(
              (sum, c) => sum + Math.max(0, c.agreedFee - c.paidFee),
              0
            );
            return (
              <Card
                key={cl.id}
                onClick={() => navigate(`/app/clients/${cl.id}`)}
                className="p-5 space-y-3 cursor-pointer hover:border-[#C6A56C]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#101D35]">{cl.fullName}</h3>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#778196]">
                      <MapPin className="h-3 w-3" /> {cl.city}, {cl.district}
                    </p>
                  </div>
                  <Badge variant="gold">{cl.clientType}</Badge>
                </div>
                <div className="space-y-1 text-xs text-[#4A5568]">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#778196]" /> {cl.mobile}
                  </p>
                  <p className="flex items-center gap-2 truncate">
                    <Mail className="h-3.5 w-3.5 text-[#778196]" /> {cl.email}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[#E7E8EC] pt-3 text-xs">
                  <span className="text-[#778196]">{clientCases.length} Linked Cases</span>
                  <span className="font-semibold text-[#101D35]">
                    Due: {formatINR(pendingBalance)}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Add New Client"
        description="Save client contact and chamber notes (local Phase 1 state)"
      >
        <form onSubmit={handleSubmit(onCreate)} className="space-y-3.5">
          <div>
            <Label>Full Name / Organisation</Label>
            <Input className="mt-1" {...register('fullName')} />
            {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName.message}</p>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Client Type</Label>
              <Select className="mt-1" {...register('clientType')}>
                <option value="Individual">Individual</option>
                <option value="Business / MSME">Business / MSME</option>
                <option value="Trust / Society">Trust / Society</option>
              </Select>
            </div>
            <div>
              <Label>Mobile Number</Label>
              <Input placeholder="+91 98422 00000" className="mt-1" {...register('mobile')} />
              {errors.mobile && <p className="mt-1 text-xs text-rose-600">{errors.mobile.message}</p>}
            </div>
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" className="mt-1" {...register('email')} />
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>City</Label>
              <Input className="mt-1" {...register('city')} />
            </div>
            <div>
              <Label>District</Label>
              <Input className="mt-1" {...register('district')} />
            </div>
          </div>
          <div>
            <Label>Address</Label>
            <Input className="mt-1" {...register('address')} />
            {errors.address && <p className="mt-1 text-xs text-rose-600">{errors.address.message}</p>}
          </div>
          <div>
            <Label>Consultation / Background Notes</Label>
            <Textarea rows={2} className="mt-1" {...register('notes')} />
          </div>
          <div className="flex justify-end gap-2 border-t border-[#E7E8EC] pt-3">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Client</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
