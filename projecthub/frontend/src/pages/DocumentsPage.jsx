import React, { useState, useEffect } from 'react';
import { FileText, Download, Upload, Trash2, CheckCircle2 } from 'lucide-react';
import { documentsAPI } from '../services/api';

export const DocumentsPage = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Proposal');
  const [file, setFile] = useState(null);

  const fetchDocs = async () => {
    try {
      setLoading(true);
      const res = await documentsAPI.getAll();
      if (res.data.success) {
        setDocuments(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('title', title || file.name);
      formData.append('category', category);
      formData.append('file', file);

      const res = await documentsAPI.upload(formData);
      if (res.data.success) {
        setTitle('');
        setFile(null);
        fetchDocs();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;
    try {
      await documentsAPI.delete(id);
      fetchDocs();
    } catch (err) {
      console.error(err);
    }
  };

  const defaultDocs = [
    {
      _id: 'doc-1',
      title: 'Project Proposal: Smart Campus Navigation v1.2',
      originalName: 'Smart_Campus_Navigation_Proposal.pdf',
      category: 'Proposal',
      fileSize: 2450000,
      createdAt: '2026-09-06T10:00:00Z',
    },
    {
      _id: 'doc-2',
      title: 'System Architecture Specification & BLE Topology',
      originalName: 'System_Architecture_Diagram_v2.pdf',
      category: 'System Architecture',
      fileSize: 4120000,
      createdAt: '2026-09-08T14:30:00Z',
    },
  ];

  const docsList = documents.length ? documents : defaultDocs;

  return (
    <div className="px-8 pb-12">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Project Documentation Repository</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Upload and archive SRS documents, architecture diagrams, progress reports, and final deliverables.
        </p>
      </div>

      {/* Upload Box */}
      <form onSubmit={handleUpload} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-6">
        <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Upload className="w-4 h-4 text-[#5844eb]" />
          <span>Upload New Deliverable</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <input
            type="text"
            placeholder="Document Title (e.g. Mid-term Progress Report)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
          >
            <option value="Proposal">Proposal</option>
            <option value="System Architecture">System Architecture</option>
            <option value="SRS">SRS</option>
            <option value="Progress Report">Progress Report</option>
            <option value="Final Report">Final Report</option>
          </select>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-purple-100 file:text-purple-700"
          />
        </div>

        <button
          type="submit"
          disabled={uploading || !file}
          className="px-5 py-2 bg-[#5844eb] hover:bg-[#4935dc] text-white text-xs font-semibold rounded-xl transition disabled:opacity-50"
        >
          {uploading ? 'Uploading...' : 'Upload File'}
        </button>
      </form>

      {/* Documents List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700">Archived Documents ({docsList.length})</span>
        </div>

        <div className="divide-y divide-slate-100">
          {docsList.map((doc) => (
            <div key={doc._id} className="p-4 flex items-center justify-between hover:bg-slate-50/60 transition">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#5844eb] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{doc.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {doc.originalName} • {(doc.fileSize ? (doc.fileSize / 1024 / 1024).toFixed(1) : '2.4')} MB •{' '}
                    <span className="font-semibold text-purple-700">{doc.category || 'Proposal'}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <a
                  href={doc.fileUrl || '#'}
                  download
                  className="p-2 text-slate-600 hover:text-[#5844eb] hover:bg-purple-50 rounded-lg transition"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  onClick={() => handleDelete(doc._id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
