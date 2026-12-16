import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const PrivacyPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
    <Badge variant="gold">Legal Notice — Placeholder</Badge>
    <h1 className="font-display mt-3 text-3xl font-semibold text-[#101D35]">Privacy Policy (Phase 1 Draft)</h1>
    <Card className="mt-6 p-6 space-y-4 text-sm leading-relaxed text-[#4A5568]">
      <p>
        This Privacy Policy is a Phase 1 UI placeholder for VakilFlow AI. In production (Phase 2+),
        all chamber records, client details, and uploaded legal documents will be isolated per
        tenant and encrypted in transit and at rest.
      </p>
      <p>
        No live personal data is transmitted to external servers in this Phase 1 frontend preview.
        All sample records shown in the workspace are fictional.
      </p>
    </Card>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
    <Badge variant="gold">Legal Notice — Placeholder</Badge>
    <h1 className="font-display mt-3 text-3xl font-semibold text-[#101D35]">Terms &amp; Conditions (Phase 1 Draft)</h1>
    <Card className="mt-6 p-6 space-y-4 text-sm leading-relaxed text-[#4A5568]">
      <p>
        These Terms &amp; Conditions serve as a Phase 1 placeholder. VakilFlow AI is a practice
        management and drafting assistance tool for qualified advocates and legal chambers.
      </p>
      <p>
        AI-generated summaries, extracted dates, and draft templates are provided solely as
        preparatory aids and require independent professional verification by the advocate on record
        before filing or relying upon them in court.
      </p>
    </Card>
  </div>
);
