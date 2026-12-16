import React, { useState } from 'react';
import { Plus, Shield, UserCheck } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import type { TeamRole } from '@/types';

const roles: TeamRole[] = [
  'Owner',
  'Senior Advocate',
  'Associate Advocate',
  'Junior Advocate',
  'Clerk',
  'Read-only staff',
];

export const TeamPage: React.FC = () => {
  const { teamMembers, addTeamMember } = useApp();
  const { toast } = useToast();
  const [inviteOpen, setInviteOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState<TeamRole>('Junior Advocate');
  const [enrolment, setEnrolment] = useState('');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    addTeamMember({
      id: `tm-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim() || '+91 98422 00000',
      role,
      enrolmentNumber: enrolment.trim() || undefined,
      status: 'Invited',
    });
    toast('Team Invite Simulated (UI-Only)', `${name} added to chamber roster.`, 'info');
    setName('');
    setEmail('');
    setMobile('');
    setEnrolment('');
    setInviteOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Chamber Team & Roles"
        subtitle="Manage advocates, juniors, and clerks with role-based permissions (Phase 1 UI)"
        actions={
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <Plus className="h-3.5 w-3.5" /> Invite Member
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {teamMembers.map((m) => (
          <Card key={m.id} className="p-5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#101D35] text-xs font-semibold text-[#C6A56C]">
                {m.name
                  .replace('Adv. ', '')
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join('')}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#101D35]">{m.name}</p>
                <p className="text-xs text-[#778196]">{m.email}</p>
                <p className="text-xs text-[#778196]">{m.mobile}</p>
                {m.enrolmentNumber && (
                  <p className="mt-1 text-[11px] font-medium text-[#101D35]">
                    Bar Enrolment: {m.enrolmentNumber}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <Badge variant="gold">{m.role}</Badge>
              <Badge variant={m.status === 'Active' ? 'success' : 'secondary'}>{m.status}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-[#101D35]">
          <Shield className="h-4 w-4 text-[#C6A56C]" /> Supported Chamber Roles (Phase 2 RBAC)
        </h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-3 text-xs text-[#4A5568]">
          {roles.map((r) => (
            <div key={r} className="flex items-center gap-2 rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] px-3 py-2">
              <UserCheck className="h-3.5 w-3.5 text-[#101D35]" />
              <span>{r}</span>
            </div>
          ))}
        </div>
      </Card>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen} title="Invite Chamber Member (UI-Only)">
        <form onSubmit={handleInvite} className="space-y-3.5">
          <div>
            <Label>Full Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Adv. Meenakshi S." className="mt-1" required />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" required />
            </div>
            <div>
              <Label>Mobile</Label>
              <Input value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 98422 00000" className="mt-1" />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Role</Label>
              <Select value={role} onChange={(e) => setRole(e.target.value as TeamRole)} className="mt-1">
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Bar Enrolment (Optional)</Label>
              <Input value={enrolment} onChange={(e) => setEnrolment(e.target.value)} placeholder="TN/XXXX/2024" className="mt-1" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E8EC]">
            <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Send Invite</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
