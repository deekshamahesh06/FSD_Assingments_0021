import React from 'react';

export const RecentActivity = ({ activities }) => {
  const defaultActivities = [
    {
      timeTag: 'TODAY',
      action: 'Dr. Priya Sharma added feedback',
    },
    {
      timeTag: 'YESTERDAY',
      action: 'Proposal submitted successfully',
    },
  ];

  let items = defaultActivities;
  if (activities && activities.length > 0) {
    items = activities;
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
      <h3 className="text-base font-bold text-slate-800 tracking-tight mb-5">Recent Activity</h3>
      
      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-purple-100">
        {items.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Purple Bullet Node */}
            <div className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full bg-[#5844eb] ring-4 ring-purple-100 shadow-sm" />
            
            <div>
              <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                {item.timeTag || (idx === 0 ? 'TODAY' : 'YESTERDAY')}
              </span>
              <p className="text-xs font-semibold text-slate-800 mt-0.5 leading-snug">
                {item.action || item.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
