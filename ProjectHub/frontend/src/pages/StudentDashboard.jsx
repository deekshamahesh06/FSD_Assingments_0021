import React from 'react';
import { StatCards } from '../components/StatCards';
import { CurrentProjectCard } from '../components/CurrentProjectCard';
import { UpcomingDeadlines } from '../components/UpcomingDeadlines';
import { RecentActivity } from '../components/RecentActivity';

export const StudentDashboard = ({ dashboardData, onViewProject }) => {
  return (
    <div className="pb-12">
      {/* 4 Stat Cards matching Figma Screenshot */}
      <StatCards isFaculty={false} stats={dashboardData?.stats} />

      {/* Main Grid: Left Wide Column (Current Project), Right Column (Upcoming Deadlines & Recent Activity) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-8">
        {/* Left Column (8 cols on lg) */}
        <div className="lg:col-span-8">
          <CurrentProjectCard
            project={dashboardData?.currentProject}
            onViewProject={onViewProject}
          />
        </div>

        {/* Right Column (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-6">
          <UpcomingDeadlines deadlines={dashboardData?.deadlines} />
          <RecentActivity activities={dashboardData?.activities} />
        </div>
      </div>
    </div>
  );
};
