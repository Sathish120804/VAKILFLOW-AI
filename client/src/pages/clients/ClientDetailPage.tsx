import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { CaseStatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import { formatIndianDate, formatINR } from '@/utils/formatters';

export const ClientDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { clients, cases, documents, payments, addClientConsultation } = useApp();

  const [consultNote, setConsultNote] = useState('');
  const client = clients.find((c) => c.id === id);

  if (!client) {
    return (
      <div className="space-y-4">
        <Button size="sm" variant="outline" onClick={() => navigate('/app/clients')}>
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Clients
        </Button>
        <Card className="p-8 text-center text-sm text-[#778196]">Client not found.</Card>
      </div>
    );
  }

  const clientCases = cases.filter((c) => c.clientId === client.id);
  const clientCaseIds = new Set(clientCases.map((c) => c.id));
  const clientDocs = documents.filter((d) => clientCaseIds.has(d.caseId));
  const clientPayments = payments.filter((p) => p.clientId === client.id);
  const outstanding = clientCases.reduce((s, c) => s + Math.max(0, c.agreedFee - c.paidFee), 0);

  const handleSaveConsult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultNote.trim()) return;
    addClientConsultation(client.id, consultNote.trim());
    setConsultNote('');
    toast('Consultation Logged', 'Note added to client record.', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={[
          { label: 'Clients', onClick: () => navigate('/app/clients') },
          { label: client.fullName },
        ]}
        title={client.fullName}
        subtitle={`${client.clientType} · ${client.city}, ${client.district}`}
        actions={<Badge variant="gold">Outstanding: {formatINR(outstanding)}</Badge>}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs text-[#4A5568]">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#C6A56C]" /> {client.mobile}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#C6A56C]" /> {client.email}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A56C]" /> {client.address}
              </p>
              {client.notes && (
                <div className="mt-3 rounded-lg bg-[#F7F5F0] p-3 text-xs text-[#202A39]">
                  {client.notes}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              {clientPayments.length === 0 ? (
                <p className="text-[#778196]">No payment records yet.</p>
              ) : (
                clientPayments.map((p) => (
                  <div key={p.id} className="flex items-center justify-between border-b border-[#E7E8EC] pb-2 last:border-0">
                    <div>
                      <p className="font-medium text-[#101D35]">{p.receiptNumber}</p>
                      <p className="text-[11px] text-[#778196]">{formatIndianDate(p.date)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#101D35]">{formatINR(p.amount)}</p>
                      <Badge variant={p.status === 'Paid' ? 'success' : 'warning'}>{p.status}</Badge>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Associated Cases ({clientCases.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {clientCases.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => navigate(`/app/cases/${c.id}`)}
                  className="flex w-full items-center justify-between rounded-lg border border-[#E7E8EC] p-3 text-left hover:border-[#C6A56C] cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#101D35]">{c.caseTitle}</p>
                    <p className="text-[11px] text-[#778196]">
                      {c.caseNumber} · {c.court}
                    </p>
                  </div>
                  <CaseStatusBadge status={c.currentStatus} />
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Consultation Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSaveConsult} className="space-y-2">
                <Textarea
                  value={consultNote}
                  onChange={(e) => setConsultNote(e.target.value)}
                  placeholder="Record client meeting summary or instructions..."
                  rows={2}
                />
                <Button type="submit" size="sm">
                  Add Consultation Note
                </Button>
              </form>
              <div className="space-y-2">
                {client.consultations.map((con) => (
                  <div key={con.id} className="rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-3 text-xs">
                    <p className="text-[#202A39]">{con.summary}</p>
                    <p className="mt-1 text-[11px] text-[#778196]">
                      {con.advocate} · {formatIndianDate(con.date)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Document Records ({clientDocs.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {clientDocs.length === 0 ? (
                <p className="text-xs text-[#778196]">No documents linked yet.</p>
              ) : (
                clientDocs.map((d) => (
                  <div key={d.id} className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-2.5 text-xs">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#101D35]" />
                      <span className="font-medium text-[#101D35]">{d.fileName}</span>
                    </div>
                    <span className="text-[#778196]">{d.category}</span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
