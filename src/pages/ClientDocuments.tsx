import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DocumentCategory, DocumentItem } from '../types';
import { FileText, UploadCloud, Search, Download, Trash2, CheckCircle2, Clock, AlertTriangle, FileUp, Filter } from 'lucide-react';

export const ClientDocuments: React.FC = () => {
  const { currentProfile, currentUser, documents, uploadDocument, deleteDocument, showToast } = useApp();

  const [activeVaultTab, setActiveVaultTab] = useState<'client' | 'staff'>('client');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Uploader modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<DocumentCategory>('Bank Statements & Receipts');
  const [docNotes, setDocNotes] = useState('');
  const [fileNameInput, setFileNameInput] = useState('');

  const companyId = currentProfile?.id || 'comp_1';
  const companyName = currentProfile?.companyName || 'My Company';

  // Filter documents for this company
  const companyDocs = documents.filter((d) => d.companyId === companyId);
  const clientUploads = companyDocs.filter((d) => d.uploaderType === 'client');
  const staffUploads = companyDocs.filter((d) => d.uploaderType === 'staff');

  const displayedDocs = (activeVaultTab === 'client' ? clientUploads : staffUploads).filter((d) => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle) {
      alert('Please enter a document title.');
      return;
    }

    uploadDocument({
      companyId,
      companyName,
      title: docTitle,
      category: docCategory,
      uploaderType: 'client',
      uploaderName: currentUser?.name || currentProfile?.contactName || 'Client User',
      fileName: fileNameInput || `${docTitle.replace(/\s+/g, '_')}.pdf`,
      fileSize: '1.4 MB',
      fileType: 'application/pdf',
      status: 'Uploaded',
      notes: docNotes,
    });

    setDocTitle('');
    setDocNotes('');
    setFileNameInput('');
    setShowUploadModal(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /><span>Completed</span></span>;
      case 'In Review':
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800"><Clock className="w-3.5 h-3.5 text-amber-600" /><span>In Review</span></span>;
      case 'Action Required':
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800"><AlertTriangle className="w-3.5 h-3.5 text-rose-600" /><span>Action Required</span></span>;
      default:
        return <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800"><FileText className="w-3.5 h-3.5" /><span>Uploaded</span></span>;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner & Summary Metrics */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Document Vault</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Secure two-way document exchange between {companyName} and BizLife (Nicole & Luke Marescia).
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/20 transition flex items-center space-x-2"
        >
          <UploadCloud className="w-5 h-5" />
          <span>Upload New Document</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-slate-400">Total Uploaded By Me</p>
            <p className="text-2xl font-extrabold text-slate-900">{clientUploads.length}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-slate-400">Shared by BizLife Staff</p>
            <p className="text-2xl font-extrabold text-slate-900">{staffUploads.length}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-slate-400">Pending Review</p>
            <p className="text-2xl font-extrabold text-slate-900">
              {companyDocs.filter((d) => d.status === 'In Review' || d.status === 'Uploaded').length}
            </p>
          </div>
        </div>
      </div>

      {/* Vault Tabs & Filters */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          {/* Tabs */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full sm:w-auto">
            <button
              onClick={() => setActiveVaultTab('client')}
              className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-xs font-bold transition ${
                activeVaultTab === 'client' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Uploaded by Me ({clientUploads.length})
            </button>
            <button
              onClick={() => setActiveVaultTab('staff')}
              className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-xs font-bold transition ${
                activeVaultTab === 'staff' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Shared by BizLife ({staffUploads.length})
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Company Registration / CIPC', 'Tax & SARS', 'Bank Statements & Receipts', 'Contracts & Legal', 'Payroll & HR', 'General Admin'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Document Table / List */}
        <div className="overflow-x-auto">
          {displayedDocs.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-700">No documents found</p>
              <p className="text-xs text-slate-500">Upload a document or change your search filter to view items.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">Document Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Size / Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {displayedDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-4">
                      <div className="font-bold text-slate-900">{doc.title}</div>
                      <div className="text-[11px] text-slate-500">{doc.fileName} {doc.notes ? `• ${doc.notes}` : ''}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-600 font-medium">{doc.category}</td>
                    <td className="py-4 px-4">{getStatusBadge(doc.status)}</td>
                    <td className="py-4 px-4 text-slate-500">
                      <div>{doc.fileSize}</div>
                      <div className="text-[10px]">{doc.createdAt}</div>
                    </td>
                    <td className="py-4 px-4 text-right space-x-2">
                      <button
                        onClick={() => showToast(`Downloading ${doc.fileName}...`)}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-700 transition"
                        title="Download Document"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      {doc.uploaderType === 'client' && (
                        <button
                          onClick={() => deleteDocument(doc.id)}
                          className="p-2 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 transition"
                          title="Delete Document"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-200 animate-fadeIn space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Upload Document</h3>
                <p className="text-xs text-slate-500">Add financial statements, tax slips, or registration certificates.</p>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Document Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Q4 Bank Statements / Invoices"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Category *</label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as DocumentCategory)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Company Registration / CIPC">Company Registration / CIPC</option>
                  <option value="Tax & SARS">Tax & SARS</option>
                  <option value="Bank Statements & Receipts">Bank Statements & Receipts</option>
                  <option value="Contracts & Legal">Contracts & Legal</option>
                  <option value="Payroll & HR">Payroll & HR</option>
                  <option value="General Admin">General Admin</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Select File (Simulated)</label>
                <div className="border-2 border-dashed border-slate-300 hover:border-emerald-500 p-6 rounded-2xl text-center bg-slate-50 cursor-pointer">
                  <FileUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-700">Drag and drop file here, or click to browse</p>
                  <p className="text-[10px] text-slate-400 mt-1">PDF, DOC, DOCX, XLS, XLSX, JPG, PNG (up to 512 MB)</p>
                  <input
                    type="text"
                    placeholder="File name (e.g. Statement_Nov_2026.pdf)"
                    value={fileNameInput}
                    onChange={(e) => setFileNameInput(e.target.value)}
                    className="mt-3 w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Notes for Nicole & Luke (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Add any context or instructions for BizLife staff..."
                  value={docNotes}
                  onChange={(e) => setDocNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-xs shadow-md transition"
                >
                  Confirm Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
