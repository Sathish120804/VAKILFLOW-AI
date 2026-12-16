import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Product', to: '/#product-preview' },
  { label: 'Features', to: '/features' },
  { label: 'Solutions', to: '/#solutions' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
];

export const PublicLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#202A39]">
      <header className="sticky top-0 z-40 border-b border-[#E7E8EC] bg-[#F7F5F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label="VakilFlow AI Home">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
            {navLinks.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  className="text-sm font-medium text-[#202A39] transition-colors hover:text-[#101D35]"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium transition-colors',
                      isActive ? 'text-[#101D35] font-semibold' : 'text-[#202A39] hover:text-[#101D35]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button size="sm">
                Get Started <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E8EC] bg-white text-[#101D35] md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#E7E8EC] bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#202A39] hover:bg-[#F7F5F0]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#202A39] hover:bg-[#F7F5F0]"
              >
                Contact
              </Link>
              <div className="mt-2 flex flex-col gap-2 border-t border-[#E7E8EC] pt-3">
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#E7E8EC] bg-[#101D35] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="space-y-3">
              <BrandLogo variant="light" />
              <p className="text-xs leading-relaxed text-slate-300/85">
                Your Legal Practice. Simplified. Built for practising advocates, junior counsel, and
                chambers across Tamil Nadu and India.
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#C6A56C] uppercase">
                Product
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/features" className="hover:text-white">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-white">
                    Pricing (Proposed)
                  </Link>
                </li>
                <li>
                  <Link to="/app" className="hover:text-white">
                    Interactive Workspace Preview
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white">
                    Create Workspace
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#C6A56C] uppercase">
                Company
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/about" className="hover:text-white">
                    About VakilFlow AI
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#C6A56C] uppercase">
                Connect
              </h4>
              <p className="text-xs text-slate-300/85">
                Chennai &amp; Coimbatore, Tamil Nadu, India
              </p>
              <p className="mt-1 text-xs text-slate-300/85">hello@vakilflow.example.in</p>
              <div className="mt-4 flex items-center gap-3 text-xs">
                <a
                  href="#linkedin"
                  onClick={(e) => e.preventDefault()}
                  className="rounded border border-slate-700 px-2.5 py-1 hover:border-[#C6A56C] hover:text-white"
                >
                  LinkedIn
                </a>
                <a
                  href="#x"
                  onClick={(e) => e.preventDefault()}
                  className="rounded border border-slate-700 px-2.5 py-1 hover:border-[#C6A56C] hover:text-white"
                >
                  X (Twitter)
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>&copy; {new Date().getFullYear()} VakilFlow AI. Phase 1 Commercial UI Foundation.</p>
            <p>AI outputs and templates are practice aids requiring advocate verification.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
