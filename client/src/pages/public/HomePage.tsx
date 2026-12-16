import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Check,
  ChevronDown,
  FileSearch,
  FolderLock,
  IndianRupee,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import courthouseImg from '@/assets/images/indian-courthouse.jpg';
import chamberImg from '@/assets/images/indian-advocate-chamber.jpg';
import scalesImg from '@/assets/images/legal-scales-gavel.jpg';
import workspaceImg from '@/assets/images/modern-legal-workspace.jpg';

const coreFeatures = [
  {
    icon: Briefcase,
    title: 'Smart Case Management',
    desc: 'Track CNR numbers, court halls, filing dates, opposing counsel, and stage-wise timelines in one structured docket.',
  },
  {
    icon: Sparkles,
    title: 'AI Case Intelligence',
    desc: 'Summarise lengthy petitions, extract critical dates, and prepare hearing checklists with source page references.',
  },
  {
    icon: CalendarDays,
    title: 'Court Diary',
    desc: 'Daily, weekly, and monthly hearing schedules with morning cause-list readiness and reminder controls.',
  },
  {
    icon: Scale,
    title: 'Legal Drafting Studio',
    desc: 'Structured templates for legal notices, affidavits, bail petitions, and client updates in English and Tamil.',
  },
  {
    icon: Users,
    title: 'Client Management',
    desc: 'Maintain client directories, consultation notes, linked cases, and transparent fee balances.',
  },
  {
    icon: FolderLock,
    title: 'Document Vault',
    desc: 'Case-wise folders for plaints, counter affidavits, FIRs, court orders, and evidence compilations.',
  },
  {
    icon: IndianRupee,
    title: 'Fee Management',
    desc: 'Track agreed retainers, tranche payments, chamber expenses, and receipt previews in INR.',
  },
];

const workflowSteps = [
  { step: '01', title: 'Create your workspace', desc: 'Set up your advocate or chamber profile with courts and practice areas.' },
  { step: '02', title: 'Organise clients and cases', desc: 'Import or add matters with CNR numbers, parties, and next hearing dates.' },
  { step: '03', title: 'Upload case documents', desc: 'File petitions, counter affidavits, and orders inside case-wise folders.' },
  { step: '04', title: 'Prepare with AI assistance', desc: 'Generate structured summaries, timelines, and bilingual drafts for verification.' },
  { step: '05', title: 'Manage your daily practice', desc: 'Run morning court appearances, tasks, and fee collections from one workspace.' },
];

const proposedTiers = [
  {
    name: 'Starter',
    price: '₹999',
    period: '/ month (Proposed)',
    audience: 'Individual & Junior Advocates',
    features: [
      'Up to 50 active cases & client directory',
      'Court diary & hearing reminders',
      'Document vault (10 GB planned)',
      'Standard English & Tamil templates',
    ],
  },
  {
    name: 'Professional',
    price: '₹2,499',
    period: '/ month (Proposed)',
    audience: 'Practising District & High Court Advocates',
    highlighted: true,
    features: [
      'Unlimited cases, clients & court diary',
      'AI Case Intelligence with page citations',
      'Bilingual Drafting Studio with version history',
      'Fee ledger, receipts & expense tracking',
    ],
  },
  {
    name: 'Chamber',
    price: '₹4,999',
    period: '/ month (Proposed)',
    audience: 'Senior Advocates & Multi-Counsel Chambers',
    features: [
      'Up to 10 team seats (Associates, Juniors, Clerks)',
      'Role-based access & shared chamber calendar',
      'Consolidated chamber analytics & billing',
      'Priority onboarding support',
    ],
  },
];

const faqs = [
  {
    q: 'Is VakilFlow AI designed for District and Taluk Court advocates in India?',
    a: 'Yes. Case fields include CNR numbers, court halls, district/taluk courts, opposing advocate details, and stage-wise hearing diaries tailored to Indian civil, criminal, family, and writ practice.',
  },
  {
    q: 'Does VakilFlow AI replace advocate verification or legal judgment?',
    a: 'No. Every AI summary, extracted date, and drafted document is explicitly marked as an assistance draft requiring verification by the practising advocate.',
  },
  {
    q: 'Can I use Tamil alongside English for client communication and drafts?',
    a: 'Yes. The AI Case Assistant and Legal Drafting Studio include dedicated Tamil explanation and bilingual template workflows designed with Tamil Nadu practitioners in mind.',
  },
  {
    q: 'Are the pricing tiers final?',
    a: 'The Starter, Professional, and Chamber tiers shown on this site are proposed commercial plans for Phase 1 evaluation and are not final guaranteed pricing.',
  },
];

export const HomePage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E7E8EC] bg-[#F7F5F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="gold" className="px-3 py-1 text-xs">
              Designed for Indian Advocates &amp; Chambers
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#101D35] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Your Legal Practice. One Intelligent Workspace.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#4A5568]">
              Manage cases, organise hearings, prepare legal documents and simplify your daily
              practice with an intelligent platform designed for Indian advocates.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/register">
                <Button size="lg">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/app">
                <Button variant="outline" size="lg">
                  Explore Platform
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-[#E7E8EC] pt-5 text-xs text-[#778196]">
              <div>
                <p className="font-semibold text-[#101D35]">Court-Ready</p>
                <p>CNR, cause-list &amp; hall tracking</p>
              </div>
              <div>
                <p className="font-semibold text-[#101D35]">Bilingual Ready</p>
                <p>English &amp; Tamil workflows</p>
              </div>
              <div>
                <p className="font-semibold text-[#101D35]">Chamber-First</p>
                <p>Cases, vault &amp; INR ledger</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-[#E7E8EC] bg-white p-3 shadow-lg">
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-7 overflow-hidden rounded-xl border border-[#E7E8EC]">
                  <img
                    src={courthouseImg}
                    alt="Heritage Indian High Court architecture in morning light"
                    className="h-56 w-full object-cover sm:h-64"
                  />
                </div>
                <div className="sm:col-span-5 overflow-hidden rounded-xl border border-[#E7E8EC]">
                  <img
                    src={chamberImg}
                    alt="Indian advocate in black coat and white neck band reviewing case briefs in chamber"
                    className="h-56 w-full object-cover sm:h-64"
                  />
                </div>
              </div>
              {/* Compact Dashboard Preview Strip */}
              <div className="mt-3 rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-4">
                <div className="flex items-center justify-between border-b border-[#E7E8EC] pb-2.5">
                  <div>
                    <p className="text-[11px] font-medium text-[#778196]">TODAY&apos;S COURT DIARY</p>
                    <p className="text-sm font-semibold text-[#101D35]">
                      Principal District Court, Coimbatore
                    </p>
                  </div>
                  <Badge variant="gold">2 Hearings</Badge>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#E7E8EC] bg-white p-2.5">
                    <p className="text-xs font-semibold text-[#101D35]">O.S. No. 214/2025</p>
                    <p className="text-[11px] text-[#778196]">10:30 AM · Final Oral Arguments</p>
                  </div>
                  <div className="rounded-lg border border-[#E7E8EC] bg-white p-2.5">
                    <p className="text-xs font-semibold text-[#101D35]">H.M.O.P. No. 412/2025</p>
                    <p className="text-[11px] text-[#778196]">02:15 PM · Interim Maintenance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Trust / Value Pillars (No fabricated metrics or endorsements) */}
      <section className="border-b border-[#E7E8EC] bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A56C]" />
            <div>
              <h3 className="text-sm font-semibold text-[#101D35]">Built for Daily Courtroom Reality</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#778196]">
                Structured around Indian court stages, adjournment histories, and chamber delegation.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FileSearch className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A56C]" />
            <div>
              <h3 className="text-sm font-semibold text-[#101D35]">Source-Referenced AI Assistance</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#778196]">
                Every AI brief highlights page citations so counsel can verify facts before citing in court.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A56C]" />
            <div>
              <h3 className="text-sm font-semibold text-[#101D35]">Single Source of Practice Truth</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#778196]">
                Connect clients, pleadings, hearing dates, and INR fee records without scattered spreadsheets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* D. Core Feature Section */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#B08E52] uppercase">Core Platform</p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#101D35] sm:text-4xl">
            Everything a Modern Chamber Needs
          </h2>
          <p className="mt-2 text-sm text-[#778196]">
            Designed to replace physical diaries, fragmented folders, and manual fee notebooks with
            one calm, disciplined workspace.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <Card key={feat.title} className="p-6 transition-colors hover:border-[#C6A56C]">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#101D35] text-[#C6A56C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#101D35]">{feat.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#778196]">{feat.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* E. How It Works */}
      <section className="border-y border-[#E7E8EC] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B08E52] uppercase">Workflow</p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#101D35]">
              How VakilFlow AI Fits Your Chamber
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {workflowSteps.map((item) => (
              <div key={item.step} className="rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-5">
                <span className="text-xs font-semibold text-[#B08E52]">{item.step}</span>
                <h3 className="mt-2 text-sm font-semibold text-[#101D35]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#778196]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Product Preview */}
      <section id="product-preview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B08E52] uppercase">
              Product Preview
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#101D35]">
              A Disciplined Command Centre for Advocates
            </h2>
          </div>
          <Link to="/app">
            <Button variant="secondary">
              Launch Interactive Preview <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E7E8EC] bg-white shadow-md">
          <div className="flex items-center justify-between border-b border-[#E7E8EC] bg-[#101D35] px-5 py-3 text-xs text-slate-200">
            <span className="font-medium">VakilFlow AI — Chamber Workspace</span>
            <span className="text-[#C6A56C]">Sundaram &amp; Associates (Sample Data)</span>
          </div>
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div className="grid gap-3 sm:grid-cols-4">
                {[
                  { label: 'Active Cases', val: '5' },
                  { label: 'Total Clients', val: '5' },
                  { label: 'Hearings This Week', val: '4' },
                  { label: 'Pending Fees', val: '₹1,10,000' },
                ].map((m) => (
                  <div key={m.label} className="rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-3">
                    <p className="text-[11px] text-[#778196]">{m.label}</p>
                    <p className="mt-1 text-lg font-semibold text-[#101D35]">{m.val}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#E7E8EC] p-4">
                <p className="text-xs font-semibold text-[#101D35]">Upcoming Hearings &amp; Cause List</p>
                <div className="mt-3 divide-y divide-[#E7E8EC] text-xs">
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#101D35]">
                      O.S. No. 214/2025 · Meenakshi Textile Mills
                    </span>
                    <span className="text-[#778196]">10:30 AM · District Court, Coimbatore</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#101D35]">
                      H.M.O.P. No. 412/2025 · Selvi Muruganandam
                    </span>
                    <span className="text-[#778196]">02:15 PM · Family Court, Salem</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#101D35]">
                      O.S. No. 508/2025 · Aravindhan Natarajan
                    </span>
                    <span className="text-[#778196]">Tomorrow · Sub-Court, Pollachi</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-4">
              <img
                src={workspaceImg}
                alt="Modern Indian legal document workspace"
                className="h-40 w-full rounded-lg object-cover"
              />
              <div>
                <p className="text-xs font-semibold text-[#101D35]">AI Case Assistant</p>
                <p className="mt-1 text-xs text-[#778196]">
                  Summarise depositions, extract dates, and explain orders in simple Tamil before
                  entering court.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Why VakilFlow */}
      <section id="solutions" className="border-y border-[#E7E8EC] bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <img
              src={scalesImg}
              alt="Brass scales of justice and gavel beside law volumes"
              className="h-80 w-full rounded-2xl border border-[#E7E8EC] object-cover shadow-sm"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#B08E52] uppercase">
              Why VakilFlow AI
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#101D35]">
              Purpose-Built for Indian District &amp; High Court Practice
            </h2>
            <p className="text-sm leading-relaxed text-[#4A5568]">
              Generic international legal software rarely reflects how Indian chambers operate.
              VakilFlow AI starts with the daily realities of advocates across Tamil Nadu and India:
              taluk and district court cause lists, CNR tracking, bilingual client communication,
              clerk coordination, and clear INR fee accounting.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              {[
                'Individual & Junior Advocates building independent practice',
                'Senior Advocates managing associates and court clerks',
                'Bilingual English & Tamil drafting support',
                'Structured Document Vault with case-wise folders',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A56C]" />
                  <span className="text-xs text-[#202A39]">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Pricing Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-wider text-[#B08E52] uppercase">
            Proposed Plans
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#101D35]">
            Transparent Plans for Every Stage of Practice
          </h2>
          <p className="mt-2 text-xs text-[#778196]">
            Indicative proposed pricing for Phase 1 evaluation. Final commercial pricing will be
            confirmed prior to general launch.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {proposedTiers.map((tier) => (
            <Card
              key={tier.name}
              className={`flex flex-col justify-between p-6 ${
                tier.highlighted ? 'border-[#101D35] ring-1 ring-[#101D35]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[#101D35]">{tier.name}</h3>
                  {tier.highlighted && <Badge variant="gold">Recommended</Badge>}
                </div>
                <p className="mt-1 text-xs text-[#778196]">{tier.audience}</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-semibold text-[#101D35]">{tier.price}</span>
                  <span className="text-xs text-[#778196]">{tier.period}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-xs text-[#202A39]">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A56C]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/register" className="mt-6 block">
                <Button
                  variant={tier.highlighted ? 'default' : 'outline'}
                  className="w-full"
                >
                  Start Workspace
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* I. FAQ */}
      <section className="border-t border-[#E7E8EC] bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-center text-3xl font-semibold text-[#101D35]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rounded-xl border border-[#E7E8EC] bg-[#F7F5F0]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-[#101D35] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#778196] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E7E8EC] px-5 py-3.5 text-xs leading-relaxed text-[#4A5568]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
