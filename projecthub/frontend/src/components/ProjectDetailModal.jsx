import React, { useState } from 'react';
import { X, CheckCircle2, Clock, FileText, Upload, Sparkles, User, Tag, Calendar, Check } from 'lucide-react';
import { projectsAPI, documentsAPI } from '../services/api';

export const ProjectDetailModal = ({ isOpen, onClose, project, onProjectUpdated }) => {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'milestones' | 'documents' | 'reviews'
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [file, setFile] = useState(null);

  if (!isOpen || !project) return null;

  const handleMilestoneClick = async (index, currentStatus) => {
    try {
      const newStatus = currentStatus === 'completed' ? 'in_progress' : 'completed';
      const res = await projectsAPI.updateMilestones(project._id, {
        milestoneIndex: index,
        status: newStatus,
      });
      if (res.data.success && onProjectUpdated) {
        onProjectUpdated(res.data.data);
      }
    } catch (err) {
      console.error('Milestone update error:', err);
    }
  };

  const handleDocumentUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      setUploading(true);
      setUploadError('');
      const formData = new FormData();
      formData.append('title', docTitle || file.name);
      formData.append('projectId', project._id);
      formData.append('category', 'Proposal');
      formData.append('file', file);

      const res = await documentsAPI.upload(formData);
      if (res.data.success) {
        setDocTitle('');
        setFile(null);
        if (onProjectUpdated) {
          // reload project
          const pRes = await projectsAPI.getById(project._id);
          if (pRes.data.success) onProjectUpdated(pRes.data.data);
        }
      }
    } catch (err) {
      setUploadError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const facultyGuideName =
    typeof project.facultyGuide === 'object'
      ? project.facultyGuide?.name || 'Dr. Priya Sharma'
      : project.facultyGuide || 'Dr. Priya Sharma';

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-7 shadow-2xl border border-slate-100 relative my-8">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-[11px] font-bold px-3 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
              {project.category || 'Web & AI'}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {project.status || 'Under Review'}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">{project.title}</h2>
          <p className="text-xs text-slate-500 mt-1">
            Team: <span className="font-semibold text-slate-700">{project.teamName || 'Innovators'}</span> • Guide:{' '}
            <span className="font-semibold text-slate-700">{facultyGuideName}</span>
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-2 border-b border-slate-100 mb-6 pb-2 text-xs font-semibold">
          {['overview', 'milestones', 'documents', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize transition ${
                activeTab === tab
                  ? 'bg-[#5844eb] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-5 text-xs text-slate-700">
            <div>
              <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider mb-1.5">Description</h4>
              <p className="leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                {project.description ||
                  'A comprehensive mobile-friendly progressive web platform offering precision turn-by-turn navigation across multi-floor campus buildings, ADA accessibility routes, augmented reality wayfinding markers, and real-time seminar room scheduling.'}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider mb-2">Key Objectives</h4>
              <ul className="space-y-1.5">
                {(project.objectives || [
                  'Build multi-level interactive vector campus maps with SVG & WebGL',
                  'Integrate hybrid positioning with BLE beacons and Wi-Fi RTT',
                  'Deliver wheelchair-accessible routing with elevator priority',
                  'Support voice-guided prompts with natural language faculty search',
                ]).map((obj, i) => (
                  <li key={i} className="flex items-start space-x-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider mb-2">Technology Stack</h4>
              <div className="flex flex-wrap gap-1.5">
                {(project.techStack || ['React', 'Node.js', 'Express', 'MongoDB', 'Three.js', 'Tailwind CSS']).map(
                  (tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200/80 rounded-lg text-[11px] font-semibold"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'milestones' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 mb-2">
              Click a milestone to mark it completed or in progress. Overall progress is calculated dynamically.
            </p>
            <div className="space-y-2">
              {(project.milestones || []).map((m, idx) => {
                const isCompleted = m.status === 'completed';
                return (
                  <div
                    key={idx}
                    onClick={() => handleMilestoneClick(idx, m.status)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition ${
                      isCompleted
                        ? 'bg-purple-50/50 border-purple-200 hover:bg-purple-50'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                          isCompleted ? 'bg-[#5844eb] text-white' : 'border-2 border-slate-300 bg-white text-slate-400'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                      </div>
                      <div>
                        <p className={`text-xs font-bold ${isCompleted ? 'text-slate-900' : 'text-slate-600'}`}>
                          {m.title}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {isCompleted
                            ? `Completed ${m.completedAt ? new Date(m.completedAt).toLocaleDateString() : ''}`
                            : 'Pending completion'}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isCompleted ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isCompleted ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-4 text-xs">
            <form onSubmit={handleDocumentUpload} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 mb-4">
              <h4 className="font-bold text-slate-800 mb-2">Upload Project Document</h4>
              {uploadError && <p className="text-rose-600 mb-2">{uploadError}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Document Title (e.g. System Architecture v2)"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs text-slate-800"
                />
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-purple-100 file:text-purple-700"
                />
              </div>
              <button
                type="submit"
                disabled={uploading || !file}
                className="px-4 py-2 bg-[#5844eb] text-white rounded-xl font-semibold shadow-sm hover:bg-[#4935dc] disabled:opacity-50 transition"
              >
                {uploading ? 'Uploading...' : 'Upload Document'}
              </button>
            </form>

            <div className="space-y-2">
              <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <FileText className="w-4 h-4 text-purple-600" />
                  <div>
                    <p className="font-bold text-slate-800">Smart_Campus_Navigation_Proposal.pdf</p>
                    <p className="text-[10px] text-slate-400">PDF Document • 2.4 MB • Uploaded by Alex Johnson</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#5844eb]">Verified</span>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <FileText className="w-4 h-4 text-purple-600" />
                  <div>
                    <p className="font-bold text-slate-800">System_Architecture_Diagram_v2.pdf</p>
                    <p className="text-[10px] text-slate-400">PDF Document • 4.1 MB • Uploaded by Alex Johnson</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#5844eb]">Verified</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-3 text-xs">
            <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900">{facultyGuideName}</span>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                  Under Review
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed mb-3">
                "Thorough literature review and strong technical roadmap. Make sure indoor beacon calibrations are validated against thick concrete campus walls in Building 3."
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-white p-2 rounded-lg border border-purple-100">
                  <span className="font-semibold text-emerald-700">Strengths:</span> Clear UI wireframes & modular microservices.
                </div>
                <div className="bg-white p-2 rounded-lg border border-purple-100">
                  <span className="font-semibold text-amber-700">Action:</span> Include fallback dead-reckoning algorithm.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
