import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  CalendarDays,
  FileText,
  FolderLock,
  IndianRupee,
  Scale,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import workspaceImg from '@/assets/images/modern-legal-workspace.jpg';

const modules = [
  {
    icon: Briefcase,
    title: 'Smart Case Management',
    summary: 'Complete docket tracking with CNR numbers, court halls, parties, opposing advocates, and timelines.',
    points: ['Filter by court, district, category, and stage', 'Stage-wise hearing history & chamber notes', 'Grid and table views for fast docket review'],
  },
  {
    icon: CalendarDays,
    title: 'Court Diary & Calendar',
    summary: 'Monthly, weekly, and daily agenda views built around morning and afternoon court sittings.',
    points: ['Court hall & purpose tracking', 'Configurable SMS, WhatsApp, or in-app reminder preferences', 'Clear next-action checklist per hearing'],
  },
  {
    icon: Sparkles,
    title: 'AI Case Intelligence',
    summary: 'Case-scoped document Q&A with source page references and simple Tamil explanations.',
    points: ['Summarise plaints, counters, and orders', 'Extract key dates & admissions', 'Explicit advocate verification disclaimers'],
  },
  {
    icon: Scale,
    title: 'Legal Drafting Studio',
    summary: 'Draft notices, affidavits, bail applications, and client updates in English and Tamil.',
    points: ['Template library for Indian court formats', 'Version history & case-linked auto-context', 'Export-ready draft workflow'],
  },
  {
    icon: FolderLock,
    title: 'Document Vault',
    summary: 'Organise plaints, counter affidavits, FIRs, and court orders in case-wise folders.',
    points: ['Category filtering & metadata tags', 'Interactive upload & preview workflow', 'Fast search across case files'],
  },
  {
    icon: Users,
    title: 'Client & Fee Ledger',
    summary: 'Track client profiles, consultation notes, agreed retainers, INR payments, and chamber expenses.',
    points: ['Receipt previews in INR', 'Pending balance visibility per case', 'Expense tracking for court fees & travel'],
  },
];

export const FeaturesPage: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
    <div className="grid items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-4">
        <Badge variant="gold">Platform Capabilities</Badge>
        <h1 className="font-display text-4xl font-semibold text-[#101D35] sm:text-5xl">
          Purpose-Built Modules for Indian Legal Practice
        </h1>
        <p className="text-sm leading-relaxed text-[#4A5568]">
          Every screen in VakilFlow AI is structured around how advocates in Tamil Nadu and across
          India actually prepare briefs, appear in court, and manage chamber administration.
        </p>
        <div className="flex gap-3 pt-2">
          <Link to="/app">
            <Button>
              Open Interactive Workspace <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="outline">View Proposed Pricing</Button>
          </Link>
        </div>
      </div>
      <div className="lg:col-span-5">
        <img
          src={workspaceImg}
          alt="Modern Indian legal workspace"
          className="h-64 w-full rounded-2xl border border-[#E7E8EC] object-cover shadow-sm"
        />
      </div>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {modules.map((mod) => {
        const Icon = mod.icon;
        return (
          <Card key={mod.title} className="p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#101D35] text-[#C6A56C]">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-[#101D35]">{mod.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#778196]">{mod.summary}</p>
            <ul className="mt-4 space-y-1.5 border-t border-[#E7E8EC] pt-3 text-xs text-[#202A39]">
              {mod.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A56C]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Card>
        );
      })}
    </div>

    <Card className="mt-12 flex flex-col items-start justify-between gap-4 bg-[#101D35] p-8 text-white sm:flex-row sm:items-center">
      <div>
        <h3 className="font-display text-2xl font-semibold">Explore the Complete Chamber Workspace</h3>
        <p className="mt-1 text-xs text-slate-300">
          Inspect cases, hearings, document vault, AI assistant, and INR finance modules in Phase 1.
        </p>
      </div>
      <Link to="/app">
        <Button variant="secondary">
          <IndianRupee className="h-4 w-4" /> Explore Dashboard
        </Button>
      </Link>
    </Card>
  </div>
);
