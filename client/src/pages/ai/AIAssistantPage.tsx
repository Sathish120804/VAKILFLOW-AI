import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  Copy,
  FileText,
  MessageSquarePlus,
  Send,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input, Label, Select } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import type { AISourceReference, AIConversation } from '@/types';

const suggestedPrompts = [
  'Summarise this document',
  'Extract important dates',
  'Identify the main arguments',
  'Explain this document in simple Tamil',
  'Prepare a hearing checklist',
];

export const AIAssistantPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { cases, documents, aiConversations, setAiConversations } = useApp();
  const { toast } = useToast();

  const initialCase = searchParams.get('case') || cases[0]?.id || '';
  const initialDoc = searchParams.get('doc') || '';

  const [selectedCaseId, setSelectedCaseId] = useState(initialCase);
  const [selectedDocId, setSelectedDocId] = useState(initialDoc);
  const [activeConvId, setActiveConvId] = useState(aiConversations[0]?.id || '');
  const [promptInput, setPromptInput] = useState('');
  const [showSummaryPanel, setShowSummaryPanel] = useState(true);

  const caseDocs = useMemo(
    () => documents.filter((d) => d.caseId === selectedCaseId),
    [documents, selectedCaseId]
  );

  const activeDoc = useMemo(
    () => caseDocs.find((d) => d.id === selectedDocId) ?? caseDocs[0],
    [caseDocs, selectedDocId]
  );

  const activeCase = cases.find((c) => c.id === selectedCaseId);
  const activeConv = aiConversations.find((c) => c.id === activeConvId) ?? aiConversations[0];

  const latestSources: AISourceReference[] = useMemo(() => {
    if (!activeConv) return [];
    for (let i = activeConv.messages.length - 1; i >= 0; i--) {
      if (activeConv.messages[i].sources?.length) {
        return activeConv.messages[i].sources!;
      }
    }
    return activeDoc
      ? [
          {
            documentName: activeDoc.fileName,
            pageRef: `Pages 1–${activeDoc.pageCount}`,
            excerpt: activeDoc.excerpt,
          },
        ]
      : [];
  }, [activeConv, activeDoc]);

  const buildMockReply = (prompt: string): { content: string; sources: AISourceReference[] } => {
    const docName = activeDoc?.fileName ?? 'Case Docket Summary';
    const caseNum = activeCase?.caseNumber ?? 'Selected Matter';
    const lower = prompt.toLowerCase();

    if (lower.includes('tamil')) {
      return {
        content: `எளிய தமிழ் விளக்கம் (${caseNum} — ${docName}):\n\nஇந்த வழக்கில் மனுதாரர் தரப்பில் தாக்கல் செய்யப்பட்டுள்ள முக்கிய ஆவணத்தின் சுருக்கம்:\n1. ஒப்பந்தம் மற்றும் ரசீதுகளின் அடிப்படையில் நிலுவைத் தொகை கோரப்பட்டுள்ளது.\n2. எதிர் தரப்பினர் பொருட்கள் பெறப்பட்டதை மறுக்கவில்லை.\n3. அடுத்த விசாரணையில் அசல் ஆவணங்களை நீதிமன்றத்தில் சமர்ப்பிக்க வேண்டும்.\n\n[Mock AI Assistance: நீதிமன்றத்தில் பயன்படுத்துவதற்கு முன் வழக்கறிஞர் சரிபார்க்கவும்.]`,
        sources: [
          {
            documentName: docName,
            pageRef: 'Page 1–3',
            excerpt: activeDoc?.excerpt ?? activeCase?.summary ?? '',
          },
        ],
      };
    }

    if (lower.includes('date')) {
      return {
        content: `Key Dates Extracted for ${caseNum}:\n• Filing Date: ${activeCase?.filingDate ?? 'N/A'}\n• Document Uploaded: ${activeDoc?.uploadedAt ?? 'N/A'}\n• Next Hearing Date: ${activeCase?.nextHearingDate ?? 'N/A'}\n\n[Mock AI Assistance: Verify all dates against certified court records and e-Courts cause list.]`,
        sources: [
          {
            documentName: docName,
            pageRef: 'Page 1, Cause Title & Verification',
            excerpt: `Matter ${caseNum} pending before ${activeCase?.court ?? 'Court'}.`,
          },
        ],
      };
    }

    if (lower.includes('checklist')) {
      return {
        content: `Hearing Preparation Checklist (${caseNum}):\n1. Carry indexed typed set and original documents (${docName}).\n2. Confirm appearance of client / witness 30 minutes prior to sitting.\n3. Keep copy of opposing counsel's memo / counter ready for rebuttal.\n4. Note next stage request in court diary.\n\n[Mock AI Assistance: Requires advocate review.]`,
        sources: [
          {
            documentName: docName,
            pageRef: `Pages 1–${activeDoc?.pageCount ?? 5}`,
            excerpt: activeDoc?.excerpt ?? 'Prepared from case docket.',
          },
        ],
      };
    }

    return {
      content: `Structured Brief for ${caseNum} (${docName}):\n\n• Core Issue: ${activeCase?.summary ?? 'Matter under adjudication.'}\n• Document Context: ${activeDoc?.excerpt ?? 'No document selected.'}\n• Suggested Submission Focus: Emphasise documentary admissions and statutory compliance.\n\n[Mock AI Assistance: Phase 1 simulated response. Verify citations and facts before relying in court.]`,
      sources: [
        {
          documentName: docName,
          pageRef: 'Page 4, Para 7–9',
          excerpt: activeDoc?.excerpt ?? activeCase?.summary ?? '',
        },
      ],
    };
  };

  const handleSend = (text?: string) => {
    const query = (text ?? promptInput).trim();
    if (!query || !activeConv) return;

    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const mockReply = buildMockReply(query);

    const updated: AIConversation = {
      ...activeConv,
      updatedAt: `Today ${now}`,
      messages: [
        ...activeConv.messages,
        { id: `u-${Date.now()}`, role: 'user', content: query, timestamp: now },
        {
          id: `a-${Date.now() + 1}`,
          role: 'assistant',
          content: mockReply.content,
          timestamp: now,
          sources: mockReply.sources,
        },
      ],
    };

    setAiConversations((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    if (!text) setPromptInput('');
  };

  const handleNewConversation = () => {
    const newConv: AIConversation = {
      id: `ai-conv-${Date.now()}`,
      title: `Brief — ${activeCase?.caseNumber ?? 'New Matter'}`,
      caseId: selectedCaseId,
      documentId: activeDoc?.id,
      updatedAt: 'Just now',
      messages: [
        {
          id: `sys-${Date.now()}`,
          role: 'assistant',
          content: `Started a new case-scoped brief for ${activeCase?.caseNumber ?? 'your selected matter'}. Select a suggested prompt or ask a question about the attached document.`,
          timestamp: 'Now',
        },
      ],
    };
    setAiConversations((prev) => [newConv, ...prev]);
    setActiveConvId(newConv.id);
  };

  const copyAnswer = (text: string) => {
    navigator.clipboard?.writeText(text);
    toast('Copied to Clipboard', 'AI response copied for advocate review.', 'info');
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="AI Case Intelligence Assistant"
        subtitle="Case-scoped document analysis with page references and Tamil explanations (Phase 1 Mock AI)"
        actions={
          <Button size="sm" onClick={handleNewConversation}>
            <MessageSquarePlus className="h-3.5 w-3.5" /> New Conversation
          </Button>
        }
      />

      {/* Advocate Verification Banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong>Advocate Verification Required:</strong> Phase 1 uses simulated mock AI responses
          to demonstrate workflow. All AI outputs in production are assistance aids requiring
          independent verification by counsel.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left Rail: Case, Document & History */}
        <Card className="p-4 lg:col-span-3 space-y-4 h-fit">
          <div>
            <Label>1. Select Case</Label>
            <Select
              value={selectedCaseId}
              onChange={(e) => {
                setSelectedCaseId(e.target.value);
                setSelectedDocId('');
              }}
              className="mt-1"
            >
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.caseNumber}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label>2. Select Document</Label>
            <Select
              value={activeDoc?.id ?? ''}
              onChange={(e) => setSelectedDocId(e.target.value)}
              className="mt-1"
            >
              {caseDocs.length === 0 ? (
                <option value="">No documents in case</option>
              ) : (
                caseDocs.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.fileName}
                  </option>
                ))
              )}
            </Select>
          </div>

          <div className="border-t border-[#E7E8EC] pt-3">
            <p className="mb-2 text-[11px] font-semibold tracking-wider text-[#778196] uppercase">
              Conversation History
            </p>
            <div className="space-y-1.5">
              {aiConversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setActiveConvId(conv.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs cursor-pointer ${
                    conv.id === activeConv?.id
                      ? 'bg-[#101D35] text-white'
                      : 'bg-[#F7F5F0] text-[#202A39] hover:bg-[#EFECE4]'
                  }`}
                >
                  <p className="truncate font-medium">{conv.title}</p>
                  <p className="text-[10px] opacity-75">{conv.updatedAt}</p>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Center: Chat & Suggested Prompts */}
        <Card className="lg:col-span-6 flex flex-col min-h-[540px]">
          <div className="flex items-center justify-between border-b border-[#E7E8EC] px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#C6A56C]" />
              <span className="text-xs font-semibold text-[#101D35]">
                {activeCase?.caseNumber} · {activeDoc?.fileName ?? 'Case Context'}
              </span>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowSummaryPanel((s) => !s)}
              className="lg:hidden"
            >
              Sources
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 max-h-[380px]">
            {activeConv?.messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[#101D35] text-white'
                      : 'border border-[#E7E8EC] bg-[#F7F5F0] text-[#202A39]'
                  }`}
                >
                  {m.content}
                </div>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-[#778196]">
                  <span>{m.timestamp}</span>
                  {m.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => copyAnswer(m.content)}
                      className="inline-flex items-center gap-1 text-[#101D35] hover:underline cursor-pointer"
                    >
                      <Copy className="h-3 w-3" /> Copy answer
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Prompts */}
          <div className="border-t border-[#E7E8EC] bg-[#F7F5F0]/50 px-4 py-2.5">
            <p className="mb-1.5 text-[10px] font-semibold text-[#778196] uppercase">
              Suggested Legal Prompts
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleSend(p)}
                  className="rounded-full border border-[#E7E8EC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#101D35] hover:border-[#C6A56C] cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t border-[#E7E8EC] p-3"
          >
            <Input
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask about dates, admissions, counter arguments, or Tamil summary..."
            />
            <Button type="submit" size="sm">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </Card>

        {/* Right Rail: Source References & Document Summary */}
        <Card className={`p-4 lg:col-span-3 space-y-4 h-fit ${showSummaryPanel ? 'block' : 'hidden lg:block'}`}>
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#101D35]">
              <BookOpen className="h-3.5 w-3.5 text-[#C6A56C]" /> Document Summary View
            </h3>
            {activeDoc ? (
              <div className="mt-2 rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-3 text-xs space-y-1.5">
                <p className="font-semibold text-[#101D35] break-all">{activeDoc.fileName}</p>
                <Badge variant="gold">{activeDoc.category}</Badge>
                <p className="text-[#4A5568] leading-relaxed">{activeDoc.excerpt}</p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#778196]">No document selected for this case.</p>
            )}
          </div>

          <div className="border-t border-[#E7E8EC] pt-3">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#101D35]">
              <FileText className="h-3.5 w-3.5 text-[#C6A56C]" /> Source &amp; Page References
            </h3>
            <div className="mt-2 space-y-2">
              {latestSources.map((src, idx) => (
                <div key={idx} className="rounded-lg border border-[#E7E8EC] p-2.5 text-xs">
                  <p className="font-semibold text-[#101D35] truncate">{src.documentName}</p>
                  <p className="text-[11px] font-medium text-[#B08E52]">{src.pageRef}</p>
                  <p className="mt-1 text-[11px] text-[#4A5568]">{src.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
