import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Briefcase,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FilePlus2,
  FolderLock,
  HelpCircle,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Menu,
  PenTool,
  Plus,
  Receipt,
  Search,
  Settings,
  Sparkles,
  Sun,
  UserPlus,
  Users,
  UsersRound,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import { cn } from '@/utils/cn';

const navGroups = [
  {
    label: 'OVERVIEW',
    items: [
      { label: 'Dashboard', to: '/app', icon: LayoutDashboard, end: true },
      { label: 'My Day', to: '/app/my-day', icon: Sun },
      { label: 'Analytics', to: '/app/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'PRACTICE',
    items: [
      { label: 'Cases', to: '/app/cases', icon: Briefcase },
      { label: 'Clients', to: '/app/clients', icon: Users },
      { label: 'Hearings & Calendar', to: '/app/hearings', icon: CalendarDays },
      { label: 'Tasks', to: '/app/tasks', icon: CheckSquare },
    ],
  },
  {
    label: 'DOCUMENTS',
    items: [
      { label: 'Document Vault', to: '/app/documents', icon: FolderLock },
      { label: 'AI Case Assistant', to: '/app/ai-assistant', icon: Sparkles },
      { label: 'Drafting Studio', to: '/app/drafting', icon: PenTool },
    ],
  },
  {
    label: 'OFFICE',
    items: [
      { label: 'Finance', to: '/app/finance', icon: IndianRupee },
      { label: 'Payments', to: '/app/payments', icon: CreditCard },
      { label: 'Expenses', to: '/app/expenses', icon: Receipt },
    ],
  },
  {
    label: 'WORKSPACE',
    items: [
      { label: 'Team', to: '/app/team', icon: UsersRound },
      { label: 'Notifications', to: '/app/notifications', icon: Bell },
      { label: 'Settings', to: '/app/settings', icon: Settings },
    ],
  },
];

export const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    profile,
    cases,
    clients,
    documents,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    activeWorkspace,
    setActiveWorkspace,
    logoutDemo,
  } = useApp();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickCreateOpen, setQuickCreateOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { cases: [], clients: [], documents: [] };
    return {
      cases: cases
        .filter(
          (c) =>
            c.caseTitle.toLowerCase().includes(q) ||
            c.caseNumber.toLowerCase().includes(q) ||
            c.cnrNumber.toLowerCase().includes(q)
        )
        .slice(0, 3),
      clients: clients
        .filter((c) => c.fullName.toLowerCase().includes(q) || c.city.toLowerCase().includes(q))
        .slice(0, 3),
      documents: documents
        .filter((d) => d.fileName.toLowerCase().includes(q) || d.caseNumber.toLowerCase().includes(q))
        .slice(0, 3),
    };
  }, [searchQuery, cases, clients, documents]);

  const hasSearchResults =
    searchResults.cases.length > 0 ||
    searchResults.clients.length > 0 ||
    searchResults.documents.length > 0;

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[#101D35] text-slate-200">
      <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
        <Link to="/app" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="light" compact={collapsed && !isMobile} />
        </Link>
        {!isMobile && (
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="hidden rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:inline-flex cursor-pointer"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Workspace Switcher */}
      {(!collapsed || isMobile) && (
        <div className="relative border-b border-slate-800 px-3 py-3">
          <button
            type="button"
            onClick={() => setWorkspaceOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-lg bg-[#182A4A] px-3 py-2 text-left text-xs hover:bg-[#233B63] cursor-pointer"
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{activeWorkspace}</p>
              <p className="truncate text-[10px] text-[#C6A56C]">Tamil Nadu Chamber</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          </button>
          {workspaceOpen && (
            <div className="absolute left-3 right-3 top-16 z-30 rounded-lg border border-slate-700 bg-[#0A1324] p-1 shadow-xl">
              {['Sundaram & Associates', 'Coimbatore District Practice', 'Madras HC Briefs'].map(
                (ws) => (
                  <button
                    key={ws}
                    type="button"
                    onClick={() => {
                      setActiveWorkspace(ws);
                      setWorkspaceOpen(false);
                      toast('Workspace Switched', `Active chamber: ${ws}`, 'info');
                    }}
                    className={cn(
                      'w-full rounded-md px-2.5 py-1.5 text-left text-xs cursor-pointer',
                      ws === activeWorkspace
                        ? 'bg-[#182A4A] text-[#C6A56C] font-medium'
                        : 'text-slate-300 hover:bg-slate-800'
                    )}
                  >
                    {ws}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-5" aria-label="Application Sidebar">
        {navGroups.map((group) => (
          <div key={group.label}>
            {(!collapsed || isMobile) && (
              <p className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    title={collapsed && !isMobile ? item.label : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors',
                        collapsed && !isMobile && 'justify-center px-2',
                        isActive
                          ? 'bg-[#182A4A] text-[#C6A56C] border-l-2 border-[#C6A56C]'
                          : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                      )
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {(!collapsed || isMobile) && (
                      <span className="truncate flex-1">{item.label}</span>
                    )}
                    {(!collapsed || isMobile) && item.label === 'Notifications' && unreadCount > 0 && (
                      <span className="rounded-full bg-[#C6A56C] px-1.5 py-0.5 text-[10px] font-semibold text-[#101D35]">
                        {unreadCount}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile Footer */}
      <div className="border-t border-slate-800 p-3">
        <div className={cn('flex items-center gap-2.5', collapsed && !isMobile && 'justify-center')}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C6A56C] text-xs font-semibold text-[#101D35]">
            KS
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-white">{profile.fullName}</p>
              <p className="truncate text-[10px] text-slate-400">{profile.enrolmentNumber}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F5F0] text-[#202A39]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:block shrink-0 border-r border-slate-800 transition-all duration-200',
          collapsed ? 'w-[70px]' : 'w-64'
        )}
      >
        <div className="sticky top-0 h-screen">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#101D35]/50" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-64 max-w-[80vw] h-full">{renderSidebarContent(true)}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#E7E8EC] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E8EC] text-[#101D35] lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Global Search */}
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778196]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cases, CNR, clients, or documents..."
                className="h-9 w-full rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] pl-9 pr-3 text-xs text-[#202A39] placeholder:text-[#778196] focus:border-[#101D35] focus:bg-white focus:outline-none"
              />

              {searchQuery.trim() !== '' && (
                <div className="absolute left-0 right-0 top-11 z-40 rounded-xl border border-[#E7E8EC] bg-white p-3 shadow-xl">
                  {!hasSearchResults ? (
                    <p className="text-xs text-[#778196] py-2 text-center">
                      No matching cases, clients, or documents found.
                    </p>
                  ) : (
                    <div className="space-y-3 text-xs">
                      {searchResults.cases.length > 0 && (
                        <div>
                          <p className="mb-1 text-[10px] font-semibold text-[#778196] uppercase">
                            Cases
                          </p>
                          {searchResults.cases.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate(`/app/cases/${c.id}`);
                              }}
                              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-[#F7F5F0] cursor-pointer"
                            >
                              <span className="font-medium text-[#101D35] truncate">{c.caseTitle}</span>
                              <span className="ml-2 shrink-0 text-[#778196]">{c.caseNumber}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.clients.length > 0 && (
                        <div>
                          <p className="mb-1 text-[10px] font-semibold text-[#778196] uppercase">
                            Clients
                          </p>
                          {searchResults.clients.map((cl) => (
                            <button
                              key={cl.id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate(`/app/clients/${cl.id}`);
                              }}
                              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-[#F7F5F0] cursor-pointer"
                            >
                              <span className="font-medium text-[#101D35]">{cl.fullName}</span>
                              <span className="text-[#778196]">{cl.city}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.documents.length > 0 && (
                        <div>
                          <p className="mb-1 text-[10px] font-semibold text-[#778196] uppercase">
                            Documents
                          </p>
                          {searchResults.documents.map((d) => (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate('/app/documents');
                              }}
                              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-[#F7F5F0] cursor-pointer"
                            >
                              <span className="font-medium text-[#101D35] truncate">{d.fileName}</span>
                              <span className="ml-2 shrink-0 text-[#778196]">{d.caseNumber}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Create */}
            <div className="relative">
              <Button
                size="sm"
                onClick={() => {
                  setQuickCreateOpen((o) => !o);
                  setNotifOpen(false);
                  setProfileOpen(false);
                }}
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Quick Create</span>
              </Button>

              {quickCreateOpen && (
                <div className="absolute right-0 top-11 z-40 w-52 rounded-xl border border-[#E7E8EC] bg-white p-1.5 shadow-xl">
                  {[
                    { label: 'New Case', icon: Briefcase, to: '/app/cases?new=1' },
                    { label: 'New Client', icon: UserPlus, to: '/app/clients?new=1' },
                    { label: 'Schedule Hearing', icon: CalendarDays, to: '/app/hearings?new=1' },
                    { label: 'Upload Document', icon: FilePlus2, to: '/app/documents?new=1' },
                    { label: 'AI Case Assistant', icon: Sparkles, to: '/app/ai-assistant' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setQuickCreateOpen(false);
                          navigate(item.to);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#202A39] hover:bg-[#F7F5F0] cursor-pointer"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#101D35]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setQuickCreateOpen(false);
                  setProfileOpen(false);
                }}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E8EC] bg-white text-[#202A39] hover:bg-[#F7F5F0] cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C6A56C]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-11 z-40 w-80 rounded-xl border border-[#E7E8EC] bg-white p-3 shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#E7E8EC] pb-2">
                    <span className="text-xs font-semibold text-[#101D35]">Notifications</span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-[#101D35] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.link) navigate(n.link);
                        }}
                        className={cn(
                          'w-full rounded-lg p-2.5 text-left transition-colors cursor-pointer',
                          n.read ? 'bg-white hover:bg-[#F7F5F0]' : 'bg-[#F5EFE2]/60 hover:bg-[#F5EFE2]'
                        )}
                      >
                        <p className="text-xs font-medium text-[#101D35]">{n.title}</p>
                        <p className="mt-0.5 text-[11px] text-[#778196]">{n.description}</p>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      navigate('/app/notifications');
                    }}
                    className="mt-2 w-full rounded-lg border border-[#E7E8EC] py-1.5 text-center text-xs font-medium text-[#101D35] hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    View all notifications
                  </button>
                </div>
              )}
            </div>

            {/* Help */}
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E8EC] bg-white text-[#202A39] hover:bg-[#F7F5F0] cursor-pointer"
              aria-label="Help & Phase 1 Guide"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setQuickCreateOpen(false);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 rounded-lg border border-[#E7E8EC] bg-white px-2.5 py-1.5 text-xs hover:bg-[#F7F5F0] cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#101D35] text-[10px] font-semibold text-[#C6A56C]">
                  KS
                </span>
                <span className="hidden md:inline font-medium text-[#101D35]">
                  {profile.fullName.replace('Adv. ', '')}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#778196]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-11 z-40 w-52 rounded-xl border border-[#E7E8EC] bg-white p-1.5 shadow-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/app/settings');
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#202A39] hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <Settings className="h-3.5 w-3.5" /> Chamber Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/');
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#202A39] hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" /> Public Marketing Site
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      logoutDemo();
                      navigate('/login');
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign Out (Demo)
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <Dialog
        open={helpOpen}
        onOpenChange={setHelpOpen}
        title="VakilFlow AI — Phase 1 Workspace Guide"
        description="Commercial SaaS Foundation & Interactive UI Preview"
      >
        <div className="space-y-3 text-xs leading-relaxed text-[#4A5568]">
          <p>
            Welcome to the Phase 1 frontend workspace of <strong>VakilFlow AI</strong>. All forms,
            search bars, filters, document uploads, AI prompts, and INR fee records operate on
            local mock state so you can test the complete advocate workflow.
          </p>
          <p>
            <strong>Phase 2 Roadmap:</strong> Live MongoDB persistence, JWT authentication, cloud
            document storage, and real AI legal document processing will be wired to the{' '}
            <code>server/</code> modules.
          </p>
        </div>
      </Dialog>
    </div>
  );
};
