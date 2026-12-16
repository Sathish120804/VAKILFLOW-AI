import React, { createContext, useContext, useState } from 'react';
import {
  initialAIConversations,
  initialAdvocateProfile,
  initialCases,
  initialClients,
  initialDocuments,
  initialExpenses,
  initialHearings,
  initialNotifications,
  initialPayments,
  initialSavedDrafts,
  initialTasks,
  initialTeamMembers,
} from '@/data/mockData';
import type {
  AIConversation,
  AdvocateProfile,
  CaseItem,
  ClientItem,
  DocumentItem,
  ExpenseRecord,
  HearingItem,
  NotificationItem,
  PaymentRecord,
  SavedDraft,
  TaskItem,
  TeamMember,
} from '@/types';

interface AppContextValue {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  loginDemo: (email?: string) => void;
  logoutDemo: () => void;
  completeOnboarding: (updates?: Partial<AdvocateProfile>) => void;

  profile: AdvocateProfile;
  updateProfile: (updates: Partial<AdvocateProfile>) => void;

  cases: CaseItem[];
  addCase: (newCase: CaseItem) => void;
  updateCase: (id: string, updates: Partial<CaseItem>) => void;
  addCaseNote: (caseId: string, content: string) => void;

  clients: ClientItem[];
  addClient: (client: ClientItem) => void;
  addClientConsultation: (clientId: string, summary: string) => void;

  hearings: HearingItem[];
  addHearing: (hearing: HearingItem) => void;
  updateHearing: (id: string, updates: Partial<HearingItem>) => void;

  tasks: TaskItem[];
  addTask: (task: TaskItem) => void;
  toggleTask: (id: string) => void;

  documents: DocumentItem[];
  addDocument: (doc: DocumentItem) => void;

  aiConversations: AIConversation[];
  setAiConversations: React.Dispatch<React.SetStateAction<AIConversation[]>>;

  savedDrafts: SavedDraft[];
  saveDraft: (draft: SavedDraft) => void;

  payments: PaymentRecord[];
  addPayment: (payment: PaymentRecord) => void;

  expenses: ExpenseRecord[];
  addExpense: (expense: ExpenseRecord) => void;

  teamMembers: TeamMember[];
  addTeamMember: (member: TeamMember) => void;

  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  activeWorkspace: string;
  setActiveWorkspace: (name: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(true);
  const [profile, setProfile] = useState<AdvocateProfile>(initialAdvocateProfile);
  const [cases, setCases] = useState<CaseItem[]>(initialCases);
  const [clients, setClients] = useState<ClientItem[]>(initialClients);
  const [hearings, setHearings] = useState<HearingItem[]>(initialHearings);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [aiConversations, setAiConversations] = useState<AIConversation[]>(initialAIConversations);
  const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>(initialSavedDrafts);
  const [payments, setPayments] = useState<PaymentRecord[]>(initialPayments);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(initialExpenses);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [activeWorkspace, setActiveWorkspace] = useState<string>('Sundaram & Associates');

  const loginDemo = (email?: string) => {
    if (email) {
      setProfile((prev) => ({ ...prev, email }));
    }
    setIsAuthenticated(true);
  };

  const logoutDemo = () => {
    setIsAuthenticated(false);
  };

  const completeOnboarding = (updates?: Partial<AdvocateProfile>) => {
    if (updates) {
      setProfile((prev) => ({ ...prev, ...updates }));
      if (updates.chamberName) setActiveWorkspace(updates.chamberName);
    }
    setHasCompletedOnboarding(true);
    setIsAuthenticated(true);
  };

  const updateProfile = (updates: Partial<AdvocateProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const addCase = (newCase: CaseItem) => {
    setCases((prev) => [newCase, ...prev]);
  };

  const updateCase = (id: string, updates: Partial<CaseItem>) => {
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const addCaseNote = (caseId: string, content: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              notes: [
                {
                  id: `cn-${Date.now()}`,
                  createdAt: new Date().toISOString().slice(0, 10),
                  author: profile.fullName,
                  content,
                },
                ...c.notes,
              ],
            }
          : c
      )
    );
  };

  const addClient = (client: ClientItem) => {
    setClients((prev) => [client, ...prev]);
  };

  const addClientConsultation = (clientId: string, summary: string) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === clientId
          ? {
              ...c,
              consultations: [
                {
                  id: `con-${Date.now()}`,
                  date: new Date().toISOString().slice(0, 10),
                  summary,
                  advocate: profile.fullName,
                },
                ...c.consultations,
              ],
            }
          : c
      )
    );
  };

  const addHearing = (hearing: HearingItem) => {
    setHearings((prev) => [hearing, ...prev]);
  };

  const updateHearing = (id: string, updates: Partial<HearingItem>) => {
    setHearings((prev) => prev.map((h) => (h.id === id ? { ...h, ...updates } : h)));
  };

  const addTask = (task: TaskItem) => {
    setTasks((prev) => [task, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const addDocument = (doc: DocumentItem) => {
    setDocuments((prev) => [doc, ...prev]);
  };

  const saveDraft = (draft: SavedDraft) => {
    setSavedDrafts((prev) => {
      const exists = prev.some((d) => d.id === draft.id);
      return exists ? prev.map((d) => (d.id === draft.id ? draft : d)) : [draft, ...prev];
    });
  };

  const addPayment = (payment: PaymentRecord) => {
    setPayments((prev) => [payment, ...prev]);
  };

  const addExpense = (expense: ExpenseRecord) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const addTeamMember = (member: TeamMember) => {
    setTeamMembers((prev) => [...prev, member]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        hasCompletedOnboarding,
        loginDemo,
        logoutDemo,
        completeOnboarding,
        profile,
        updateProfile,
        cases,
        addCase,
        updateCase,
        addCaseNote,
        clients,
        addClient,
        addClientConsultation,
        hearings,
        addHearing,
        updateHearing,
        tasks,
        addTask,
        toggleTask,
        documents,
        addDocument,
        aiConversations,
        setAiConversations,
        savedDrafts,
        saveDraft,
        payments,
        addPayment,
        expenses,
        addExpense,
        teamMembers,
        addTeamMember,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        activeWorkspace,
        setActiveWorkspace,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
