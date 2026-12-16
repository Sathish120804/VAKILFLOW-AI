import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { Tabs } from '@/components/ui/tabs';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';

export const SettingsPage: React.FC = () => {
  const { profile, updateProfile } = useApp();
  const { toast } = useToast();

  const [tab, setTab] = useState('profile');
  const [fullName, setFullName] = useState(profile.fullName);
  const [enrolmentNumber, setEnrolmentNumber] = useState(profile.enrolmentNumber);
  const [mobile, setMobile] = useState(profile.mobile);
  const [chamberName, setChamberName] = useState(profile.chamberName);
  const [chamberAddress, setChamberAddress] = useState(profile.chamberAddress);
  const [defaultCourt, setDefaultCourt] = useState(profile.defaultCourt);
  const [preferredLanguage, setPreferredLanguage] = useState(profile.preferredLanguage);

  const [smsReminders, setSmsReminders] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const [twoFactorUi, setTwoFactorUi] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      enrolmentNumber,
      mobile,
      chamberName,
      chamberAddress,
      defaultCourt,
      preferredLanguage,
    });
    toast('Settings Updated', 'Chamber preferences saved to local Phase 1 state.', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workspace & Chamber Settings"
        subtitle="Manage advocate profile, chamber details, notification rules, and security preferences"
      />

      <Tabs
        value={tab}
        onValueChange={setTab}
        options={[
          { value: 'profile', label: 'Advocate & Chamber' },
          { value: 'notifications', label: 'Notifications' },
          { value: 'security', label: 'Security & Language' },
        ]}
      />

      {tab === 'profile' && (
        <Card className="max-w-3xl">
          <CardHeader>
            <CardTitle>Advocate &amp; Chamber Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Full Name</Label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label>Bar Council Enrolment Number</Label>
                  <Input
                    value={enrolmentNumber}
                    onChange={(e) => setEnrolmentNumber(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Mobile Number</Label>
                  <Input value={mobile} onChange={(e) => setMobile(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label>Primary Court</Label>
                  <Input value={defaultCourt} onChange={(e) => setDefaultCourt(e.target.value)} className="mt-1" />
                </div>
              </div>

              <div>
                <Label>Chamber Name</Label>
                <Input value={chamberName} onChange={(e) => setChamberName(e.target.value)} className="mt-1" />
              </div>

              <div>
                <Label>Chamber Address</Label>
                <Textarea
                  value={chamberAddress}
                  onChange={(e) => setChamberAddress(e.target.value)}
                  rows={2}
                  className="mt-1"
                />
              </div>

              <Button type="submit">Save Profile Changes</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {tab === 'notifications' && (
        <Card className="max-w-2xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-semibold text-[#101D35]">Notification Preferences (UI Config)</h3>
          <label className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-3 cursor-pointer">
            <span>Evening-prior SMS reminder for next day&apos;s court hearings</span>
            <input type="checkbox" checked={smsReminders} onChange={(e) => setSmsReminders(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-3 cursor-pointer">
            <span>Morning 7:30 AM chamber cause-list digest email</span>
            <input type="checkbox" checked={emailDigest} onChange={(e) => setEmailDigest(e.target.checked)} />
          </label>
          <Button
            size="sm"
            onClick={() => toast('Preferences Saved', 'Notification settings updated.', 'success')}
          >
            Save Preferences
          </Button>
        </Card>
      )}

      {tab === 'security' && (
        <Card className="max-w-2xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-semibold text-[#101D35]">Language &amp; Security Settings</h3>
          <div>
            <Label>Workspace Language Preference</Label>
            <Select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as 'English' | 'English + Tamil')}
              className="mt-1 max-w-xs"
            >
              <option value="English + Tamil">English + Tamil (Bilingual)</option>
              <option value="English">English Only</option>
            </Select>
          </div>
          <label className="flex items-center justify-between rounded-lg border border-[#E7E8EC] p-3 cursor-pointer">
            <span>Require OTP / 2FA on new device login (Planned Phase 2)</span>
            <input type="checkbox" checked={twoFactorUi} onChange={(e) => setTwoFactorUi(e.target.checked)} />
          </label>
          <Button
            size="sm"
            onClick={() => toast('Security Updated', 'Workspace configuration saved.', 'success')}
          >
            Save Configuration
          </Button>
        </Card>
      )}
    </div>
  );
};
