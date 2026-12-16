import React, { useState } from 'react';
import { AlertTriangle, Download, History, Save } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { draftTemplates } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';

export const DraftingStudioPage: React.FC = () => {
  const { cases, savedDrafts, saveDraft } = useApp();
  const { toast } = useToast();

  const [selectedTemplateId, setSelectedTemplateId] = useState(draftTemplates[0].id);
  const [selectedCaseId, setSelectedCaseId] = useState(cases[0]?.id ?? '');
  const [language, setLanguage] = useState<'English' | 'Tamil'>('English');
  const [draftTitle, setDraftTitle] = useState(draftTemplates[0].title);
  const [editorBody, setEditorBody] = useState(draftTemplates[0].englishBody);
  const [activeDraftId, setActiveDraftId] = useState(savedDrafts[0]?.id ?? '');

  const currentTemplate = draftTemplates.find((t) => t.id === selectedTemplateId) ?? draftTemplates[0];
  const activeSaved = savedDrafts.find((d) => d.id === activeDraftId);

  const handleSelectTemplate = (tplId: string) => {
    const tpl = draftTemplates.find((t) => t.id === tplId);
    if (!tpl) return;
    setSelectedTemplateId(tplId);
    setDraftTitle(tpl.title);
    setEditorBody(language === 'English' ? tpl.englishBody : tpl.tamilBody);
  };

  const handleLanguageChange = (lang: 'English' | 'Tamil') => {
    setLanguage(lang);
    setEditorBody(lang === 'English' ? currentTemplate.englishBody : currentTemplate.tamilBody);
  };

  const handleSaveDraft = () => {
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const id = activeDraftId || `drf-${Date.now()}`;
    const existingVersions = activeSaved?.versions ?? [];

    saveDraft({
      id,
      title: draftTitle,
      templateType: currentTemplate.type,
      caseId: selectedCaseId,
      language,
      content: editorBody,
      updatedAt: `Today ${now}`,
      versions: [
        {
          id: `ver-${Date.now()}`,
          savedAt: `Today ${now}`,
          label: `v1.${existingVersions.length} (${language})`,
          content: editorBody,
        },
        ...existingVersions,
      ],
    });
    setActiveDraftId(id);
    toast('Draft Saved', 'Version snapshot added to Drafting Studio history.', 'success');
  };

  const handleExportTxt = () => {
    const blob = new Blob([editorBody], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draftTitle.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Draft Exported', 'Downloaded draft text file for advocate review.', 'info');
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Legal Drafting Studio"
        subtitle="Bilingual English & Tamil legal templates with version history (Phase 1 UI)"
        actions={
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={handleExportTxt}>
              <Download className="h-3.5 w-3.5" /> Export (.txt)
            </Button>
            <Button size="sm" onClick={handleSaveDraft}>
              <Save className="h-3.5 w-3.5" /> Save Draft
            </Button>
          </div>
        }
      />

      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong>Drafts Require Advocate Review:</strong> Templates and generated text are
          preparatory drafts only and must be reviewed and settled by the advocate on record.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Template Library */}
        <Card className="p-4 lg:col-span-3 space-y-3 h-fit">
          <p className="text-[11px] font-semibold tracking-wider text-[#778196] uppercase">
            Template Library
          </p>
          <div className="space-y-1.5">
            {draftTemplates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.id)}
                className={`w-full rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                  selectedTemplateId === tpl.id
                    ? 'border-[#101D35] bg-[#101D35] text-white'
                    : 'border-[#E7E8EC] bg-white hover:border-[#C6A56C]'
                }`}
              >
                <p className="text-xs font-semibold">{tpl.title}</p>
                <p className="mt-0.5 text-[10px] opacity-80">{tpl.type}</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Draft Editor */}
        <Card className="p-5 lg:col-span-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Draft Title</Label>
              <Input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Linked Case</Label>
              <Select value={selectedCaseId} onChange={(e) => setSelectedCaseId(e.target.value)} className="mt-1">
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.caseNumber} — {c.petitioner}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="inline-flex rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-1">
              {(['English', 'Tamil'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                    language === lang ? 'bg-white text-[#101D35] shadow-xs' : 'text-[#778196]'
                  }`}
                >
                  {lang === 'Tamil' ? 'தமிழ் (Tamil)' : 'English'}
                </button>
              ))}
            </div>
            <Badge variant="gold">Draft — Review Required</Badge>
          </div>

          <Textarea
            value={editorBody}
            onChange={(e) => setEditorBody(e.target.value)}
            rows={16}
            className="font-mono text-xs leading-relaxed"
          />
        </Card>

        {/* Version History */}
        <Card className="p-4 lg:col-span-3 space-y-3 h-fit">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#101D35]">
            <History className="h-3.5 w-3.5 text-[#C6A56C]" /> Version History
          </h3>
          <div className="space-y-2">
            {(activeSaved?.versions ?? []).map((ver) => (
              <button
                key={ver.id}
                type="button"
                onClick={() => setEditorBody(ver.content)}
                className="w-full rounded-lg border border-[#E7E8EC] bg-[#F7F5F0] p-2.5 text-left text-xs hover:border-[#C6A56C] cursor-pointer"
              >
                <p className="font-semibold text-[#101D35]">{ver.label}</p>
                <p className="text-[10px] text-[#778196]">{ver.savedAt}</p>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
