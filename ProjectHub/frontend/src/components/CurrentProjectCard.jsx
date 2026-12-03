import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const CurrentProjectCard = ({ project, onViewProject }) => {
  const currentProject = project || {
    title: 'Smart Campus Navigation',
    teamName: 'Innovators',
    facultyGuide: { name: 'Dr. Priya Sharma' },
    category: 'Web & AI',
    status: 'Under Review',
    progress: 80,
    milestones: [
      { title: 'Team Created', status: 'completed' },
      { title: 'Proposal Submitted', status: 'completed' },
      { title: 'Docs Uploaded', status: 'completed' },
      { title: 'Faculty Review', status: 'completed' },
      { title: 'Final Approval', status: 'pending' },
    ],
  };

  let facultyGuideName = 'Dr. Priya Sharma';

  if (typeof currentProject.facultyGuide === 'object') {
    facultyGuideName = currentProject.facultyGuide?.name || facultyGuideName;
  } else if (currentProject.facultyGuide) {
    facultyGuideName = currentProject.facultyGuide;
  }

  const defaultMilestones = [
    { title: 'Team Created', status: 'completed' },
    { title: 'Proposal Submitted', status: 'completed' },
    { title: 'Docs Uploaded', status: 'completed' },
    { title: 'Faculty Review', status: 'completed' },
    { title: 'Final Approval', status: 'pending' },
  ];

  let milestones = defaultMilestones;

  if (currentProject.milestones && currentProject.milestones.length > 0) {
    milestones = currentProject.milestones;
  }

  const getStatusBadge = (status) => {
    switch (status) {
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
    <div className="bg-white rounded-2xl p-7 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md transition duration-200">
      {/* Top Card Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-slate-800 tracking-tight">Current Project</h3>
        <span
          className={`text-[11px] font-bold px-3 py-1 rounded-full border ${getStatusBadge(
            currentProject.status
          )}`}
        >
          {currentProject.status || 'Under Review'}
        </span>
      </div>

      {/* Project Title */}
      <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-4">
        {currentProject.title}
      </h2>

      {/* Meta Grid */}
      <div className="grid grid-cols-3 gap-4 mb-7">
        <div>
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">TEAM</p>
          <p className="text-sm font-bold text-slate-800 mt-0.5">
            {currentProject.teamName || currentProject.team?.name || 'Innovators'}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">FACULTY GUIDE</p>
          <p className="text-sm font-bold text-slate-800 mt-0.5">{facultyGuideName}</p>
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">CATEGORY</p>
          <p className="text-sm font-bold text-slate-800 mt-0.5">{currentProject.category || 'Web & AI'}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-7">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold text-slate-600">Project Progress</span>
          <span className="font-extrabold text-[#5b45f0]">{currentProject.progress || 80}%</span>
        </div>
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#6366f1] via-[#7c3aed] to-[#5844eb] rounded-full transition-all duration-500"
            style={{ width: `${currentProject.progress || 80}%` }}
          />
        </div>
      </div>

      {/* 5-Step Milestone Stepper matching Figma */}
      <div className="mb-7">
        <div className="relative flex items-center justify-between">
          {/* Connector Line behind steps */}
          <div className="absolute left-3 right-3 top-2.5 -translate-y-1/2 h-[3px] bg-slate-200 z-0">
            <div
              className="h-full bg-[#5b45f0] transition-all duration-500"
              style={{
                width: `${
                  milestones.filter((m) => m.status === 'completed').length >= 4
                    ? 85
                    : milestones.filter((m) => m.status === 'completed').length * 22
                }%`,
              }}
            />
          </div>

          {milestones.map((milestone, idx) => {
            const isCompleted = milestone.status === 'completed';
            const isCurrent = milestone.status === 'in_progress';

            return (
              <div key={idx} className="relative z-10 flex flex-col items-center group">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-[#5844eb] text-white shadow-sm ring-2 ring-purple-100'
                      : isCurrent
                      ? 'bg-[#5844eb] text-white ring-4 ring-purple-200 animate-pulse'
                      : 'bg-white border-2 border-slate-300'
                  }`}
                >
                  {isCompleted && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] mt-2 whitespace-nowrap font-medium ${
                    isCompleted || isCurrent ? 'text-slate-800 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {milestone.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={() => onViewProject(currentProject)}
        className="inline-flex items-center space-x-2 bg-[#5844eb] hover:bg-[#4a36dc] text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition shadow-sm hover:shadow active:scale-95"
      >
        <span>View Project</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
