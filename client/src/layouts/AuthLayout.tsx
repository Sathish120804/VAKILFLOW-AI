import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Badge } from '@/components/ui/badge';
import chamberImg from '@/assets/images/indian-advocate-chamber.jpg';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen grid bg-[#F7F5F0] lg:grid-cols-12">
      <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#101D35] p-10 text-white">
        <Link to="/">
          <BrandLogo variant="light" />
        </Link>

        <div className="space-y-6">
          <img
            src={chamberImg}
            alt="Indian advocate in black coat reviewing briefs"
            className="h-64 w-full rounded-xl border border-slate-700/70 object-cover"
          />
          <div>
            <Badge variant="gold" className="mb-3">
              Phase 1 — UI-Only Preview
            </Badge>
            <h2 className="font-display text-3xl font-semibold leading-snug text-white">
              One Intelligent Workspace for Your Chamber.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Organise cases, court diaries, client records, and bilingual legal drafts without
              clutter.
            </p>
          </div>
        </div>

        <p className="text-[11px] text-slate-400">
          Note: Authentication in Phase 1 is UI-only for product walkthroughs; live JWT/MongoDB
          authentication will connect in Phase 2.
        </p>
      </div>

      <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-7">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Link to="/">
              <BrandLogo />
            </Link>
            <Badge variant="gold">UI-Only Preview</Badge>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
