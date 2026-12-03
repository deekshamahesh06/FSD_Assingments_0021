import React from 'react';
import { Folder, Clock, MessageSquare, Users, CheckCircle2, FileWarning } from 'lucide-react';

export const StatCards = ({ isFaculty, stats }) => {
  if (isFaculty) {
    const facultyCards = [
      {
        title: 'ASSIGNED PROJECTS',
        value: stats?.assignedProjects?.value || '12',
        subtext: stats?.assignedProjects?.subtext || 'Under your supervision',
        icon: Folder,
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-600',
      },
      {
        title: 'PENDING REVIEWS',
        value: stats?.pendingReviews?.value || '04',
        subtext: stats?.pendingReviews?.subtext || 'Requires your attention',
        icon: Clock,
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-600',
        subtextColor: 'text-amber-600',
      },
      {
        title: 'APPROVED PROJECTS',
        value: stats?.approvedProjects?.value || '06',
        subtext: stats?.approvedProjects?.subtext || 'Successfully approved',
        icon: CheckCircle2,
        iconBg: 'bg-emerald-100',
        iconColor: 'text-emerald-600',
        subtextColor: 'text-emerald-600',
      },
      {
        title: 'CHANGES REQUIRED',
        value: stats?.changesRequired?.value || '02',
        subtext: stats?.changesRequired?.subtext || 'Awaiting resubmission',
        icon: FileWarning,
        iconBg: 'bg-rose-100',
        iconColor: 'text-rose-500',
        subtextColor: 'text-rose-600',
      },
    ];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-8 mb-6">
        {facultyCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md transition duration-200"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1">
                    {card.title}
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    {card.value}
                  </p>
                  <p className={`text-xs mt-1 font-medium ${card.subtextColor || 'text-slate-500'}`}>
                    {card.subtext}
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Student Cards
  const studentCards = [
    {
      title: 'ACTIVE PROJECTS',
      value: stats?.activeProjects?.value || '02',
      subtext: stats?.activeProjects?.subtext || '+1 this semester',
      icon: Folder,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      title: 'PENDING REVIEWS',
      value: stats?.pendingReviews?.value || '01',
      subtext: stats?.pendingReviews?.subtext || 'Needs attention',
      icon: Clock,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      subtextColor: 'text-amber-600',
    },
    {
      title: 'FEEDBACK RECEIVED',
      value: stats?.feedbackReceived?.value || '03',
      subtext: stats?.feedbackReceived?.subtext || '2 new this week',
      icon: MessageSquare,
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600',
    },
    {
      title: 'TEAM MEMBERS',
      value: stats?.teamMembers?.value || '04',
      subtext: stats?.teamMembers?.subtext || 'Across projects',
      icon: Users,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-8 mb-6">
      {studentCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md transition duration-200"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1">
                  {card.title}
                </p>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {card.value}
                </p>
                <p className={`text-xs mt-1 font-medium ${card.subtextColor || 'text-slate-500'}`}>
                  {card.subtext}
                </p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                <Icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
