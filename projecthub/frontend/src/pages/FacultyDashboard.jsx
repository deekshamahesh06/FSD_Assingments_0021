import React from 'react';
import { StatCards } from '../components/StatCards';
import { RecentSubmissionsTable } from '../components/RecentSubmissionsTable';
import { UpcomingDeadlines } from '../components/UpcomingDeadlines';
import { SupervisionOverview } from '../components/SupervisionOverview';

export const FacultyDashboard = ({ dashboardData, onReviewProject, onViewProject }) => {
  return (
    <div className="pb-12">
      {/* 4 Stat Cards matching Figma Image 5 */}
      <StatCards isFaculty={true} stats={dashboardData?.stats} />

      {/* Main Grid: Left Wide Column (Recent Submissions Table), Right Column (Upcoming Deadlines & Supervision Overview) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-8">
        {/* Left Column (8 cols on lg) */}
        <div className="lg:col-span-8">
          <RecentSubmissionsTable
            submissions={dashboardData?.recentSubmissions}
            onReview={onReviewProject}
            onView={onViewProject}
          />
        </div>

        {/* Right Column (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-6">
          <UpcomingDeadlines deadlines={dashboardData?.deadlines} />
          <SupervisionOverview supervision={dashboardData?.supervision} />
        </div>
      </div>
    </div>
  );
};
