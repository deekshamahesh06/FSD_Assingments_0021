import React from 'react';

export const SupervisionOverview = ({ supervision }) => {
  const percentage = supervision?.percentage || 60;
  const subtext = supervision?.text || '6 out of 10 approved projects finalised.';

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
      <h3 className="text-base font-bold text-slate-800 tracking-tight mb-4">Supervision Overview</h3>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600">Evaluation Completion</span>
          <span className="font-extrabold text-[#5844eb]">{percentage}%</span>
        </div>

        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#6366f1] via-[#7c3aed] to-[#5844eb] rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="text-[11px] text-slate-400 mt-2">{subtext}</p>
      </div>
    </div>
  );
};
