import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';

const practiceAreaOptions = [
  'Civil & Property',
  'Criminal Bail & Trial',
  'Commercial Disputes',
  'Family Law',
  'Writ / High Court',
  'Motor Accident (MACT)',
  'Consumer Forum',
  'Sec. 138 NI Act',
];

const steps = [
  'Advocate Profile',
  'Chamber Information',
  'Practice Areas',
  'Workspace Preferences',
  'Dashboard Introduction',
];

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { profile, completeOnboarding } = useApp();
  const { toast } = useToast();

  const [step, setStep] = useState(0);
  const [fullName, setFullName] = useState(profile.fullName);
  const [enrolmentNumber, setEnrolmentNumber] = useState(profile.enrolmentNumber);
  const [chamberName, setChamberName] = useState(profile.chamberName);
  const [chamberAddress, setChamberAddress] = useState(profile.chamberAddress);
  const [selectedAreas, setSelectedAreas] = useState<string[]>(profile.practiceAreas);
  const [preferredLanguage, setPreferredLanguage] = useState<'English' | 'English + Tamil'>(
    profile.preferredLanguage
  );
  const [defaultCourt, setDefaultCourt] = useState(profile.defaultCourt);

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleFinish = () => {
    completeOnboarding({
      fullName,
      enrolmentNumber,
      chamberName,
      chamberAddress,
      practiceAreas: selectedAreas,
      preferredLanguage,
      defaultCourt,
    });
    toast('Workspace Ready', 'Welcome to your VakilFlow AI chamber workspace.', 'success');
    navigate('/app');
  };

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <Badge variant="gold">
          Step {step + 1} of {steps.length}
        </Badge>
        <span className="text-xs font-medium text-[#778196]">{steps[step]}</span>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {steps.map((s, idx) => (
          <div
            key={s}
            className={`h-1.5 rounded-full ${idx <= step ? 'bg-[#101D35]' : 'bg-[#E7E8EC]'}`}
          />
        ))}
      </div>

      <div className="mt-6 min-h-[240px]">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#101D35]">
              Advocate Profile
            </h2>
            <div>
              <Label>Advocate Full Name</Label>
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
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#101D35]">
              Chamber Information
            </h2>
            <div>
              <Label>Chamber / Office Name</Label>
              <Input value={chamberName} onChange={(e) => setChamberName(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Chamber Address</Label>
              <Textarea
                value={chamberAddress}
                onChange={(e) => setChamberAddress(e.target.value)}
                rows={3}
                className="mt-1"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#101D35]">
              Practice Areas
            </h2>
            <p className="text-xs text-[#778196]">
              Select your primary areas of practice to tailor templates and dashboard filters.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {practiceAreaOptions.map((area) => {
                const active = selectedAreas.includes(area);
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => toggleArea(area)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium cursor-pointer ${
                      active
                        ? 'border-[#101D35] bg-[#101D35] text-white'
                        : 'border-[#E7E8EC] bg-white text-[#202A39] hover:bg-[#F7F5F0]'
                    }`}
                  >
                    <span>{area}</span>
                    {active && <Check className="h-3.5 w-3.5 text-[#C6A56C]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#101D35]">
              Workspace Preferences
            </h2>
            <div>
              <Label>Preferred Drafting &amp; AI Language</Label>
              <Select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as 'English' | 'English + Tamil')}
                className="mt-1"
              >
                <option value="English + Tamil">English + Tamil (Bilingual)</option>
                <option value="English">English Only</option>
              </Select>
            </div>
            <div>
              <Label>Primary Court</Label>
              <Input value={defaultCourt} onChange={(e) => setDefaultCourt(e.target.value)} className="mt-1" />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#101D35]">
              Your Chamber Workspace is Ready
            </h2>
            <p className="text-xs leading-relaxed text-[#4A5568]">
              Inside your dashboard, you can manage active cases, review today&apos;s court diary,
              store case documents, test AI document assistance, and track INR retainers.
            </p>
            <div className="rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-4 text-xs space-y-1.5">
              <p>
                <span className="font-semibold text-[#101D35]">Advocate:</span> {fullName}
              </p>
              <p>
                <span className="font-semibold text-[#101D35]">Chamber:</span> {chamberName}
              </p>
              <p>
                <span className="font-semibold text-[#101D35]">Primary Court:</span> {defaultCourt}
              </p>
              <p>
                <span className="font-semibold text-[#101D35]">Language Mode:</span> {preferredLanguage}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#E7E8EC] pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </Button>

        {step < steps.length - 1 ? (
          <Button type="button" onClick={() => setStep((s) => s + 1)}>
            Next <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        ) : (
          <Button type="button" onClick={handleFinish}>
            Enter Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    </Card>
  );
};
