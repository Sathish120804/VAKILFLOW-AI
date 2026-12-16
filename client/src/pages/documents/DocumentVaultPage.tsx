import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Eye,
  FileText,
  Folder,
  Search,
  Sparkles,
  Upload,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';
import type { DocumentCategory, DocumentItem } from '@/types';
import { formatIndianDate } from '@/utils/formatters';

const categories: ('All' | DocumentCategory)[] = [
  'All',
  'Petition',
  'Counter affidavit',
  'FIR',
  'Court order',
  'Evidence',
  'Legal notice',
  'Other',
];

export const DocumentVaultPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { documents, cases, addDocument } = useApp();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('All Folders');
  const [selectedCategory, setSelectedCategory] = useState<'All' | DocumentCategory>('All');
  const [selectedCaseId, setSelectedCaseId] = useState('All');
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const uploadOpen = searchParams.get('new') === '1';
  const setUploadOpen = (open: boolean) => {
    if (open) setSearchParams({ new: '1' });
    else setSearchParams({});
  };

  // Upload mock form state
  const [fileName, setFileName] = useState('');
  const [uploadCaseId, setUploadCaseId] = useState(cases[0]?.id ?? '');
  const [uploadCategory, setUploadCategory] = useState<DocumentCategory>('Petition');
  const [uploadFolder, setUploadFolder] = useState('Pleadings');
  const [uploadExcerpt, setUploadExcerpt] = useState('');

  const folders = useMemo(
    () => ['All Folders', ...Array.from(new Set(documents.map((d) => d.folder)))],
    [documents]
  );

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return documents.filter((d) => {
      const matchQ =
        !q ||
        d.fileName.toLowerCase().includes(q) ||
        d.caseNumber.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q));
      const matchFolder = selectedFolder === 'All Folders' || d.folder === selectedFolder;
      const matchCategory = selectedCategory === 'All' || d.category === selectedCategory;
      const matchCase = selectedCaseId === 'All' || d.caseId === selectedCaseId;
      return matchQ && matchFolder && matchCategory && matchCase;
    });
  }, [documents, search, selectedFolder, selectedCategory, selectedCaseId]);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const linkedCase = cases.find((c) => c.id === uploadCaseId);
    if (!fileName.trim() || !linkedCase) return;

    addDocument({
      id: `doc-${Date.now()}`,
      fileName: fileName.trim().endsWith('.pdf') ? fileName.trim() : `${fileName.trim()}.pdf`,
      caseId: linkedCase.id,
      caseNumber: linkedCase.caseNumber,
      folder: uploadFolder,
      category: uploadCategory,
      fileSize: '1.2 MB',
      pageCount: 12,
      uploadedAt: new Date().toISOString().slice(0, 10),
      uploadedBy: 'Adv. Karthikeyan Sundaram',
      tags: [uploadCategory, 'Local Upload'],
      excerpt:
        uploadExcerpt.trim() ||
        'Uploaded in Phase 1 mock Document Vault. Ready for preview and AI Case Assistant review.',
    });

    toast('Document Added (Mock Vault)', 'File metadata stored in local session.', 'success');
    setFileName('');
    setUploadExcerpt('');
    setUploadOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Vault"
        subtitle="Case-wise pleadings, court orders, FIRs, and evidence compilations"
        actions={
          <Button size="sm" onClick={() => setUploadOpen(true)}>
            <Upload className="h-3.5 w-3.5" /> Upload Document
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Folder Navigation */}
        <Card className="p-4 lg:col-span-3 h-fit space-y-4">
          <div>
            <p className="mb-2 text-[11px] font-semibold tracking-wider text-[#778196] uppercase">
              Folders
            </p>
            <div className="space-y-1">
              {folders.map((folder) => (
                <button
                  key={folder}
                  type="button"
                  onClick={() => setSelectedFolder(folder)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium cursor-pointer ${
                    selectedFolder === folder
                      ? 'bg-[#101D35] text-white'
                      : 'text-[#202A39] hover:bg-[#F7F5F0]'
                  }`}
                >
                  <Folder className="h-3.5 w-3.5 text-[#C6A56C]" />
                  <span className="truncate">{folder}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E7E8EC] pt-3">
            <Label>Filter by Case</Label>
            <Select
              value={selectedCaseId}
              onChange={(e) => setSelectedCaseId(e.target.value)}
              className="mt-1.5"
            >
              <option value="All">All Cases</option>
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.caseNumber}
                </option>
              ))}
            </Select>
          </div>
        </Card>

        {/* Main File List */}
        <div className="space-y-4 lg:col-span-9">
          <Card className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778196]" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search file names, case numbers, or tags..."
                className="pl-9"
              />
            </div>
            <Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'All' | DocumentCategory)}
              className="w-auto min-w-[160px]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </Select>
          </Card>

          {filteredDocs.length === 0 ? (
            <EmptyState
              icon={<FileText className="h-5 w-5" />}
              title="No documents found"
              description="Adjust your folder or category filter, or upload a new case document."
            />
          ) : (
            <div className="space-y-3">
              {filteredDocs.map((doc) => (
                <Card key={doc.id} className="p-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#101D35]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#101D35]">{doc.fileName}</p>
                      <p className="mt-0.5 text-xs text-[#778196]">
                        {doc.caseNumber} · {doc.folder} · {doc.pageCount} pages · {doc.fileSize} ·
                        Uploaded {formatIndianDate(doc.uploadedAt)}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge variant="gold">{doc.category}</Badge>
                        {doc.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button size="sm" variant="outline" onClick={() => setPreviewDoc(doc)}>
                      <Eye className="h-3.5 w-3.5" /> Preview
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => navigate(`/app/ai-assistant?case=${doc.caseId}&doc=${doc.id}`)}
                    >
                      <Sparkles className="h-3.5 w-3.5" /> AI Brief
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* PDF Preview Modal Placeholder */}
      <Dialog
        open={Boolean(previewDoc)}
        onOpenChange={(open) => !open && setPreviewDoc(null)}
        title={previewDoc?.fileName ?? 'Document Preview'}
        description={
          previewDoc
            ? `${previewDoc.caseNumber} · ${previewDoc.category} · ${previewDoc.pageCount} pages`
            : undefined
        }
        maxWidth="xl"
      >
        {previewDoc && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#E7E8EC] bg-[#F7F5F0] p-6 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E7E8EC] pb-2 text-xs text-[#778196]">
                <span>PDF Viewer Placeholder (Phase 1 UI)</span>
                <span>Uploaded by {previewDoc.uploadedBy}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#202A39]">{previewDoc.excerpt}</p>
              <p className="text-xs text-[#778196]">
                In Phase 2, signed cloud PDF streaming and full-page OCR search will render here.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPreviewDoc(null)}>
                Close
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  const target = previewDoc;
                  setPreviewDoc(null);
                  navigate(`/app/ai-assistant?case=${target.caseId}&doc=${target.id}`);
                }}
              >
                <Sparkles className="h-3.5 w-3.5" /> Analyse in AI Assistant
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Upload Modal */}
      <Dialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        title="Upload Case Document (Phase 1 Mock)"
        description="Simulates uploading a legal PDF into the case-wise Document Vault"
      >
        <form onSubmit={handleUpload} className="space-y-3.5">
          <div>
            <Label>Select File (or enter document name)</Label>
            <Input
              type="file"
              accept=".pdf,.doc,.docx"
              className="mt-1"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setFileName(f.name);
              }}
            />
            <Input
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="Or type file name, e.g. Reply_Notice_2026.pdf"
              className="mt-2"
              required
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Case</Label>
              <Select value={uploadCaseId} onChange={(e) => setUploadCaseId(e.target.value)} className="mt-1">
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.caseNumber}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Document Category</Label>
              <Select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as DocumentCategory)}
                className="mt-1"
              >
                {categories
                  .filter((c) => c !== 'All')
                  .map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
              </Select>
            </div>
          </div>
          <div>
            <Label>Folder</Label>
            <Input value={uploadFolder} onChange={(e) => setUploadFolder(e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label>Summary / Metadata Note</Label>
            <Textarea
              value={uploadExcerpt}
              onChange={(e) => setUploadExcerpt(e.target.value)}
              rows={2}
              placeholder="Brief note about this document..."
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2 border-t border-[#E7E8EC] pt-3">
            <Button type="button" variant="outline" onClick={() => setUploadOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add to Vault</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
