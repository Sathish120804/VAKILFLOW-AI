export type CaseCategory =
  | 'Civil'
  | 'Criminal'
  | 'Family'
  | 'Property'
  | 'Commercial'
  | 'Writ / Constitutional'
  | 'Motor Accident (MACT)'
  | 'Consumer';

export type CaseStatus =
  | 'Active'
  | 'Argue / Hearing'
  | 'Evidence Stage'
  | 'Judgment Reserved'
  | 'Pending Filing'
  | 'Disposed';

export type PriorityLevel = 'High' | 'Medium' | 'Low';

export interface CaseTimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  actor: string;
}

export interface CaseNote {
  id: string;
  createdAt: string;
  author: string;
  content: string;
}

export interface CaseItem {
  id: string;
  caseTitle: string;
  caseNumber: string;
  caseYear: number;
  cnrNumber: string;
  court: string;
  district: string;
  state: string;
  caseCategory: CaseCategory;
  caseType: string;
  petitioner: string;
  respondent: string;
  opposingAdvocate: string;
  filingDate: string;
  currentStatus: CaseStatus;
  nextHearingDate: string;
  clientId: string;
  agreedFee: number;
  paidFee: number;
  summary: string;
  timeline: CaseTimelineEvent[];
  notes: CaseNote[];
}

export interface ClientConsultationNote {
  id: string;
  date: string;
  summary: string;
  advocate: string;
}

export interface ClientItem {
  id: string;
  fullName: string;
  clientType: 'Individual' | 'Business / MSME' | 'Trust / Society';
  mobile: string;
  email: string;
  city: string;
  district: string;
  address: string;
  notes: string;
  createdAt: string;
  consultations: ClientConsultationNote[];
}

export interface HearingItem {
  id: string;
  caseId: string;
  caseTitle: string;
  caseNumber: string;
  court: string;
  courtHall: string;
  date: string;
  time: string;
  purpose: string;
  notes: string;
  nextAction: string;
  status: 'Upcoming' | 'Completed' | 'Adjourned';
  reminderEnabled: boolean;
  reminderChannel: 'SMS & In-App' | 'WhatsApp & Email' | 'In-App Only';
}

export interface TaskItem {
  id: string;
  title: string;
  caseId?: string;
  caseNumber?: string;
  dueDate: string;
  priority: PriorityLevel;
  completed: boolean;
  assignee: string;
}

export type DocumentCategory =
  | 'Petition'
  | 'Counter affidavit'
  | 'FIR'
  | 'Court order'
  | 'Evidence'
  | 'Legal notice'
  | 'Other';

export interface DocumentItem {
  id: string;
  fileName: string;
  caseId: string;
  caseNumber: string;
  folder: string;
  category: DocumentCategory;
  fileSize: string;
  pageCount: number;
  uploadedAt: string;
  uploadedBy: string;
  tags: string[];
  excerpt: string;
}

export interface AISourceReference {
  documentName: string;
  pageRef: string;
  excerpt: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: AISourceReference[];
}

export interface AIConversation {
  id: string;
  title: string;
  caseId: string;
  documentId?: string;
  updatedAt: string;
  messages: AIMessage[];
}

export type DraftTemplateType =
  | 'Legal notice'
  | 'Affidavit'
  | 'Bail application'
  | 'Petition'
  | 'Counter affidavit'
  | 'Reply notice'
  | 'Client communication';

export interface DraftTemplate {
  id: string;
  title: string;
  type: DraftTemplateType;
  description: string;
  englishBody: string;
  tamilBody: string;
}

export interface DraftVersion {
  id: string;
  savedAt: string;
  label: string;
  content: string;
}

export interface SavedDraft {
  id: string;
  title: string;
  templateType: DraftTemplateType;
  caseId?: string;
  language: 'English' | 'Tamil';
  content: string;
  updatedAt: string;
  versions: DraftVersion[];
}

export interface PaymentRecord {
  id: string;
  receiptNumber: string;
  clientId: string;
  clientName: string;
  caseId: string;
  caseNumber: string;
  amount: number;
  date: string;
  mode: 'UPI' | 'Bank Transfer (NEFT/IMPS)' | 'Cheque' | 'Cash';
  status: 'Paid' | 'Pending' | 'Partial';
  notes: string;
}

export interface ExpenseRecord {
  id: string;
  title: string;
  caseId?: string;
  caseNumber?: string;
  category: 'Court Fee & Stamp' | 'Clerk & Filing' | 'Photocopy & Typing' | 'Travel' | 'Office Utility';
  amount: number;
  date: string;
  notes: string;
}

export type TeamRole =
  | 'Owner'
  | 'Senior Advocate'
  | 'Associate Advocate'
  | 'Junior Advocate'
  | 'Clerk'
  | 'Read-only staff';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: TeamRole;
  enrolmentNumber?: string;
  status: 'Active' | 'Invited';
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'hearing' | 'task' | 'payment' | 'document';
  link?: string;
}

export interface AdvocateProfile {
  fullName: string;
  email: string;
  mobile: string;
  enrolmentNumber: string;
  state: string;
  city: string;
  chamberName: string;
  chamberAddress: string;
  practiceAreas: string[];
  preferredLanguage: 'English' | 'English + Tamil';
  defaultCourt: string;
}
