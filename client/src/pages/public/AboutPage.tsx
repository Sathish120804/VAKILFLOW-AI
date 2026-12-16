import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import chamberImg from '@/assets/images/indian-advocate-chamber.jpg';
import courthouseImg from '@/assets/images/indian-courthouse.jpg';

export const AboutPage: React.FC = () => (
  <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
    <div className="grid items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-4">
        <Badge variant="gold">About VakilFlow AI</Badge>
        <h1 className="font-display text-4xl font-semibold text-[#101D35]">
          Built to Respect the Craft of Indian Advocacy
        </h1>
        <p className="text-sm leading-relaxed text-[#4A5568]">
          VakilFlow AI is an Indian legal-tech product focused on helping individual advocates,
          junior counsel, and small-to-mid-sized chambers manage their daily practice with clarity.
          Starting with practitioners in Tamil Nadu, our mission is to bring structured case
          records, reliable court diaries, and careful AI document assistance to district and
          taluk court chambers.
        </p>
        <Link to="/contact">
          <Button>Contact Our Team</Button>
        </Link>
      </div>
      <div className="lg:col-span-6 grid grid-cols-2 gap-4">
        <img
          src={chamberImg}
          alt="Indian advocate reviewing legal briefs"
          className="h-60 w-full rounded-xl border border-[#E7E8EC] object-cover"
        />
        <img
          src={courthouseImg}
          alt="Heritage Indian courthouse architecture"
          className="h-60 w-full rounded-xl border border-[#E7E8EC] object-cover"
        />
      </div>
    </div>

    <div className="grid gap-6 md:grid-cols-3">
      {[
        {
          title: 'Clarity Over Clutter',
          desc: 'Chambers need calm, fast-loading screens during busy morning court hours — not noisy dashboards.',
        },
        {
          title: 'Advocate-in-the-Loop AI',
          desc: 'AI assists with summarisation, date extraction, and bilingual drafting while keeping verification strictly with counsel.',
        },
        {
          title: 'Regional Depth',
          desc: 'Designed around Tamil Nadu & Indian district court terminology, CNR numbers, and bilingual client communication.',
        },
      ].map((item) => (
        <Card key={item.title} className="p-6">
          <h2 className="text-base font-semibold text-[#101D35]">{item.title}</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#778196]">{item.desc}</p>
        </Card>
      ))}
    </div>
  </div>
);
