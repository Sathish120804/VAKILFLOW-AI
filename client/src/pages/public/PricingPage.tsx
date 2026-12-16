import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const plans = [
  {
    name: 'Starter',
    monthly: 999,
    annual: 799,
    audience: 'Individual & Junior Advocates',
    features: [
      'Up to 50 active cases & client profiles',
      'Court diary & daily cause-list view',
      'Document vault (10 GB planned)',
      'English & Tamil basic draft templates',
    ],
  },
  {
    name: 'Professional',
    monthly: 2499,
    annual: 1999,
    audience: 'Practising District & High Court Advocates',
    highlighted: true,
    features: [
      'Unlimited cases, clients & hearings',
      'AI Case Intelligence with source page refs',
      'Bilingual Drafting Studio + version history',
      'INR fee ledger, receipts & expense tracking',
    ],
  },
  {
    name: 'Chamber',
    monthly: 4999,
    annual: 3999,
    audience: 'Senior Advocates & Multi-Counsel Chambers',
    features: [
      'Up to 10 team seats (Associates, Juniors, Clerks)',
      'Role-based access permissions',
      'Shared chamber calendar & task delegation',
      'Consolidated chamber analytics',
    ],
  },
];

export const PricingPage: React.FC = () => {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="gold">Proposed Commercial Pricing</Badge>
        <h1 className="font-display mt-3 text-4xl font-semibold text-[#101D35]">
          Planned Pricing for Indian Legal Chambers
        </h1>
        <p className="mt-2 text-sm text-[#778196]">
          These tiers represent proposed pricing for Phase 1 planning and are subject to finalisation
          before commercial billing begins.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#E7E8EC] bg-white p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
              !annual ? 'bg-[#101D35] text-white' : 'text-[#778196]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
              annual ? 'bg-[#101D35] text-white' : 'text-[#778196]'
            }`}
          >
            Annual (Indicative 20% off)
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col justify-between p-6 ${
              plan.highlighted ? 'border-[#101D35] ring-1 ring-[#101D35]' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#101D35]">{plan.name}</h2>
                {plan.highlighted && <Badge variant="gold">Most Popular</Badge>}
              </div>
              <p className="mt-1 text-xs text-[#778196]">{plan.audience}</p>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-3xl font-semibold text-[#101D35]">
                  ₹{(annual ? plan.annual : plan.monthly).toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-[#778196]">/ month (Proposed)</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-[#202A39]">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A56C]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/register" className="mt-6 block">
              <Button variant={plan.highlighted ? 'default' : 'outline'} className="w-full">
                Create Workspace
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
};
