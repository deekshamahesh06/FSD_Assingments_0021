import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, ArrowRight, FolderKanban } from 'lucide-react';
import { projectsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const ProjectsPage = ({ onOpenNewProject, onViewProject, onReviewProject }) => {
  const { isFaculty } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await projectsAPI.getAll({ search, status: status !== 'All' ? status : undefined });
      if (res.data.success) {
        setProjects(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [status]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProjects();
  };

  const getStatusBadge = (st) => {
    switch (st) {
      case 'Approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Changes Requested':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Under Review':
      case 'Pending Review':
      default:
        return 'bg-[#fff8e6] text-[#b45309] border-[#fde68a]';
    }
  };

  return (
    <div className="px-8 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            {isFaculty ? 'All Supervised Projects' : 'My Project Initiatives'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isFaculty
              ? 'Evaluate, supervise, and mentor student academic projects across departments.'
              : 'Track proposal approvals, milestones, and deliverables.'}
          </p>
        </div>

        {!isFaculty && (
          <button
            onClick={onOpenNewProject}
            className="inline-flex items-center space-x-1.5 bg-[#5844eb] hover:bg-[#4935dc] text-white text-xs font-semibold px-4 py-2 rounded-xl transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>New Project Proposal</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-100 mb-6 shadow-sm">
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, team, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 text-xs rounded-xl focus:outline-none focus:border-[#5844eb]"
          />
        </form>

        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto">
          {['All', 'Under Review', 'Pending Review', 'Approved', 'Changes Requested'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatus(tab)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-xl whitespace-nowrap transition ${
                status === tab
                  ? 'bg-[#5844eb] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-400 text-xs">Loading projects from MongoDB...</div>
      ) : projects.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
          <FolderKanban className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-700">No projects found</p>
          <p className="text-xs text-slate-400 mt-1">Try clearing your filters or create a new proposal.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj) => (
            <div
              key={proj._id}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                    {proj.category || 'Web & AI'}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                      proj.status
                    )}`}
                  >
                    {proj.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug mb-1">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-4">
                  {proj.description}
                </p>

                <div className="space-y-1 text-[11px] text-slate-600 mb-4 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                  <p>
                    <span className="font-semibold text-slate-900">Team:</span>{' '}
                    {proj.teamName || 'Innovators'} ({proj.memberCount || 4} members)
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Progress:</span>{' '}
                    <span className="text-[#5844eb] font-bold">{proj.progress || 0}%</span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onViewProject(proj)}
                  className="text-xs font-bold text-[#5844eb] hover:underline flex items-center space-x-1"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {isFaculty && ['Pending Review', 'Under Review'].includes(proj.status) && (
                  <button
                    onClick={() => onReviewProject(proj)}
                    className="bg-[#5844eb] hover:bg-[#4935dc] text-white text-xs font-semibold px-3 py-1 rounded-lg transition"
                  >
                    Evaluate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
