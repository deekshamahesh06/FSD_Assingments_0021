import React from 'react';
import { Calendar } from 'lucide-react';

export const UpcomingDeadlines = ({ deadlines }) => {
  const defaultDeadlines = [
    {
      title: 'Proposal Revision',
      dueDate: 'September 12, 2026',
      daysRemaining: '2 days remaining',
      iconBg: 'bg-amber-100 text-amber-600',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: 'Final Documentation',
      dueDate: 'September 18, 2026',
      daysRemaining: '8 days remaining',
      iconBg: 'bg-purple-100 text-purple-600',
      badgeClass: 'bg-slate-50 text-slate-700 border-slate-200',
    },
    {
      title: 'Project Presentation',
      dueDate: 'September 25, 2026',
      daysRemaining: '15 days remaining',
      iconBg: 'bg-purple-100 text-purple-600',
      badgeClass: 'bg-slate-50 text-slate-700 border-slate-200',
    },
  ];

  let items = defaultDeadlines;
  if (deadlines && deadlines.length > 0) {
    items = deadlines;
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] mb-6">
      <h3 className="text-base font-bold text-slate-800 tracking-tight mb-4">Upcoming Deadlines</h3>
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isAmber = idx === 0 || item.badgeVariant === 'amber';
          let dueDate = 'September 2026';

          if (item.dueDate) {
            dueDate = item.dueDate;

            if (typeof item.dueDate === 'string' && item.dueDate.includes('T')) {
              dueDate = new Date(item.dueDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              });
            }
          }

          let daysRemaining = '15 days remaining';
          if (idx === 0) {
            daysRemaining = '2 days remaining';
          } else if (idx === 1) {
            daysRemaining = '8 days remaining';
          }

          if (item.daysRemaining) {
            daysRemaining = item.daysRemaining;
          }

          return (
            <div
              key={idx}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 transition duration-150"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isAmber ? 'bg-amber-100 text-amber-600' : 'bg-purple-100 text-purple-600'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">{item.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {dueDate}
                  </p>
                </div>
              </div>

              <span
                className={`text-[10px] font-semibold px-2.5 py-1 rounded-md border shrink-0 ${
                  isAmber
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {daysRemaining}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
