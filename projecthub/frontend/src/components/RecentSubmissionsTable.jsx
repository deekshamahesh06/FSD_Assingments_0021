import React, { useState } from 'react';
import { Search, Filter, Eye, CheckCircle2, Clock } from 'lucide-react';

export const RecentSubmissionsTable = ({ submissions, onReview, onView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const defaultSubmissions = [
    {
      _id: '1',
      title: 'Smart Campus Navigation',
      teamName: 'Innovators',
      memberCount: 4,
      submissionDate: 'Sept 6, 2026',
      status: 'Pending Review',
    },
    {
      _id: '2',
      title: 'AI Attendance System',
      teamName: 'Tech Titans',
      memberCount: 3,
      submissionDate: 'Sept 5, 2026',
      status: 'Pending Review',
    },
    {
      _id: '3',
      title: 'Campus Safety App',
      teamName: 'Code Crafters',
      memberCount: 4,
      submissionDate: 'Sept 4, 2026',
      status: 'Approved',
    },
  ];

  const rawList = submissions?.length ? submissions : defaultSubmissions;

  const filteredList = rawList.filter((item) => {
    const matchesSearch =
      item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.teamName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.team?.name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Pending' && ['Pending Review', 'Under Review'].includes(item.status)) ||
      (statusFilter === 'Approved' && item.status === 'Approved');

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Changes Requested':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Pending Review':
      case 'Under Review':
      default:
        return 'bg-[#fff8e6] text-[#b45309] border-[#fde68a]';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h3 className="text-base font-bold text-slate-800 tracking-tight">Recent Submissions</h3>

        <div className="flex items-center space-x-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-slate-50/80 border border-slate-200/80 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition w-44 sm:w-56"
            />
          </div>

          <div className="relative">
            <button
              onClick={() =>
                setStatusFilter((prev) => (prev === 'All' ? 'Pending' : prev === 'Pending' ? 'Approved' : 'All'))
              }
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 transition shadow-sm"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>{statusFilter === 'All' ? 'Filter' : statusFilter}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="pb-3 pr-4">PROJECT</th>
              <th className="pb-3 px-4">TEAM</th>
              <th className="pb-3 px-4">STUDENTS</th>
              <th className="pb-3 px-4">SUBMITTED</th>
              <th className="pb-3 px-4">STATUS</th>
              <th className="pb-3 pl-4 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredList.map((item, idx) => {
              const formattedDate = item.submissionDate
                ? typeof item.submissionDate === 'string' && item.submissionDate.includes('T')
                  ? new Date(item.submissionDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : item.submissionDate
                : 'Sept 6, 2026';

              const isPending = ['Pending Review', 'Under Review'].includes(item.status);

              return (
                <tr key={item._id || idx} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 pr-4 font-bold text-slate-900">{item.title}</td>
                  <td className="py-4 px-4 text-slate-600 font-medium">
                    {item.teamName || item.team?.name || 'Innovators'}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    {item.memberCount || 4} members
                  </td>
                  <td className="py-4 px-4 text-slate-500">{formattedDate}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    {isPending ? (
                      <button
                        onClick={() => onReview(item)}
                        className="bg-[#5844eb] hover:bg-[#4935dc] text-white text-[11px] font-semibold px-4 py-1.5 rounded-lg shadow-sm hover:shadow transition transform active:scale-95"
                      >
                        Review
                      </button>
                    ) : (
                      <button
                        onClick={() => onView(item)}
                        className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[11px] font-semibold px-4 py-1.5 rounded-lg shadow-sm transition"
                      >
                        View
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
