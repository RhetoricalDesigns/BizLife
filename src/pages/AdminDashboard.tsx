import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DocumentStatus, DocumentCategory } from '../types';
import { Users, FileText, CheckCircle2, Clock, AlertTriangle, Download, UploadCloud, Search, ShieldCheck, Activity, Send } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { profiles, documents, updateDocumentStatus, uploadDocument, activityLogs, showToast } = useApp();

  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(profiles[0]?.id || 'comp_1');
  const [searchQuery, setSearchQuery] = useState('');

  // Staff file upload state for selected client
  const [showStaffUploadModal, setShowStaffUploadModal] = useState(false);
  const [staffDocTitle, setStaffDocTitle] = useState('');
  const [staffCategory, setStaffCategory] = useState<DocumentCategory>('Tax & SARS');
  const [staffNotes, setStaffNotes] = useState('');
  const [staffFileName, setStaffFileName] = useState('');

  const selectedProfile = profiles.find((p) => p.id === selectedCompanyId) || profiles[0];
  const clientDocs = documents.filter((d) => d.companyId === selectedCompanyId);

  const filteredClients = profiles.filter(
    (p) =>
      p.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStaffUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffDocTitle) {
      alert('Please enter a document title.');
      return;
    }

    uploadDocument({
      companyId: selectedProfile.id,
      companyName: selectedProfile.companyName,
      title: staffDocTitle,
      category: staffCategory,
      uploaderType: 'staff',
      uploaderName: 'Nicole Marescia',
      fileName: staffFileName || `${staffDocTitle.replace(/\s+/g, '_')}.pdf`,
      fileSize: '3.2 MB',
      fileType: 'application/pdf',
      status: 'Completed',
      notes: staffNotes || 'Prepared by BizLife Advisory Team.',
    });

    setStaffDocTitle('');
    setStaffNotes('');
    setStaffFileName('');
    setShowStaffUploadModal(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>BizLife Staff & Admin Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Client Document Manager</h1>
          <p className="text-xs text-slate-300 mt-1">
            Logged in as Nicole Marescia. Select a client company to inspect profiles, review uploads, and return processed files.
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
            {profiles.length}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-200">Active Clients</p>
            <p className="text-[10px] text-slate-400">All vaults synchronized</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Client List & Selected Client Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Client Directory List */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center space-x-2">
              <Users className="w-5 h-5 text-emerald-600" />
              <span>Client Directory</span>
            </h2>
            <span className="text-xs font-bold text-slate-400">{profiles.length} companies</span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search clients by name or CIPC..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredClients.map((client) => {
              const docCount = documents.filter((d) => d.companyId === client.id).length;
              const isSelected = client.id === selectedCompanyId;
              return (
                <div
                  key={client.id}
                  onClick={() => setSelectedCompanyId(client.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    isSelected
                      ? 'bg-emerald-50/80 border-emerald-500 shadow-xs'
                      : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900 text-sm">{client.companyName}</p>
                    <p className="text-xs text-slate-500">{client.contactName} • {client.registrationNumber}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {docCount} docs
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Client Vault & Status Manager */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          {selectedProfile && (
            <>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <h2 className="text-xl font-extrabold text-slate-900">{selectedProfile.companyName}</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Contact: <span className="font-semibold text-slate-700">{selectedProfile.contactName}</span> ({selectedProfile.email}) • CIPC: {selectedProfile.registrationNumber}
                  </p>
                </div>

                <button
                  onClick={() => setShowStaffUploadModal(true)}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md transition flex items-center space-x-1.5"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Return File to Client</span>
                </button>
              </div>

              {/* Document List for Selected Client */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Document Vault ({clientDocs.length} items)
                </h3>

                {clientDocs.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    No documents uploaded for this client yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {clientDocs.map((doc) => (
                      <div key={doc.id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-slate-900 text-sm">{doc.title}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${doc.uploaderType === 'staff' ? 'bg-teal-100 text-teal-800' : 'bg-blue-100 text-blue-800'}`}>
                              {doc.uploaderType === 'staff' ? 'By BizLife Staff' : `By ${doc.uploaderName}`}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            {doc.category} • {doc.fileSize} • {doc.createdAt}
                          </p>
                          {doc.notes && <p className="text-xs text-slate-600 italic">"{doc.notes}"</p>}
                        </div>

                        {/* Status dropdown & download */}
                        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
                          <select
                            value={doc.status}
                            onChange={(e) => updateDocumentStatus(doc.id, e.target.value as DocumentStatus)}
                            className={`text-xs font-bold rounded-xl px-3 py-2 border focus:outline-none ${
                              doc.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                : doc.status === 'In Review'
                                ? 'bg-amber-100 text-amber-800 border-amber-300'
                                : doc.status === 'Action Required'
                                ? 'bg-rose-100 text-rose-800 border-rose-300'
                                : 'bg-slate-200 text-slate-800 border-slate-300'
                            }`}
                          >
                            <option value="Uploaded">Uploaded</option>
                            <option value="In Review">In Review</option>
                            <option value="Action Required">Action Required</option>
                            <option value="Completed">Completed</option>
                          </select>

                          <button
                            onClick={() => showToast(`Downloading ${doc.fileName}...`)}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Activity Audit Log */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-4">
          <Activity className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-extrabold text-slate-900">Administrative Audit & Activity Log</h2>
        </div>

        <div className="space-y-3">
          {activityLogs.map((log) => (
            <div key={log.id} className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900">{log.companyName}:</span>{' '}
                <span className="text-slate-700">{log.action}</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Actor: {log.actor}</span>
              </div>
              <span className="text-slate-400 font-medium shrink-0 ml-4">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Upload Modal */}
      {showStaffUploadModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-200 animate-fadeIn space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Return Document to {selectedProfile.companyName}</h3>
                <p className="text-xs text-slate-500">Upload completed management accounts, tax returns, or CIPC certificates.</p>
              </div>
              <button
                onClick={() => setShowStaffUploadModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleStaffUploadSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Document Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. November Management Accounts & SARS Filing"
                  value={staffDocTitle}
                  onChange={(e) => setStaffDocTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Category *</label>
                <select
                  value={staffCategory}
                  onChange={(e) => setStaffCategory(e.target.value as DocumentCategory)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Tax & SARS">Tax & SARS</option>
                  <option value="Company Registration / CIPC">Company Registration / CIPC</option>
                  <option value="Bank Statements & Receipts">Bank Statements & Receipts</option>
                  <option value="Contracts & Legal">Contracts & Legal</option>
                  <option value="Payroll & HR">Payroll & HR</option>
                  <option value="General Admin">General Admin</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">File Name</label>
                <input
                  type="text"
                  placeholder="Processed_Report.pdf"
                  value={staffFileName}
                  onChange={(e) => setStaffFileName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Staff Notes / Instructions</label>
                <textarea
                  rows={3}
                  placeholder="Add notes for client..."
                  value={staffNotes}
                  onChange={(e) => setStaffNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="pt-2 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowStaffUploadModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-bold text-xs shadow-md transition"
                >
                  Upload & Notify Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
