import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { FacultyDashboard } from './pages/FacultyDashboard';
import { ProjectsPage } from './pages/ProjectsPage';
import { TeamsPage } from './pages/TeamsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { SettingsPage } from './pages/SettingsPage';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { NewProjectModal } from './components/NewProjectModal';
import { FacultyReviewModal } from './components/FacultyReviewModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { dashboardAPI, notificationsAPI } from './services/api';

const AppContent = () => {
  const { isAuthenticated, loading, isFaculty, user } = useAuth();
  const [authView, setAuthView] = useState('login'); // 'login' | 'register'
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Dashboard & Application state
  const [dashboardData, setDashboardData] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(2);
  const [dataLoading, setDataLoading] = useState(false);

  // Modals state
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);

  // Fetch real Dashboard data from backend
  const fetchDashboardData = async () => {
    if (!isAuthenticated) return;
    try {
      setDataLoading(true);
      const res = await dashboardAPI.getStats();
      if (res.data.success) {
        setDashboardData(res.data);
      }
    } catch (err) {
      console.warn('Dashboard fetch error:', err.message);
    } finally {
      setDataLoading(false);
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await notificationsAPI.getAll();
      if (res.data.success) {
        setNotifications(res.data.data);
        setUnreadCount(res.data.unreadCount ?? res.data.data.filter((n) => !n.isRead).length);
      }
    } catch (err) {
      console.warn('Notifications fetch error:', err.message);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
      fetchNotifications();
      // Reset to dashboard whenever user or role changes
      setActiveTab('dashboard');
    }
  }, [isAuthenticated, user?.role, user?._id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#15082d] flex items-center justify-center text-white font-medium text-sm">
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
          <span>Loading ProjectHub...</span>
        </div>
      </div>
    );
  }

  // Unauthenticated view
  if (!isAuthenticated) {
    if (authView === 'register') {
      return <RegisterPage onSwitchToLogin={() => setAuthView('login')} />;
    }
    return <LoginPage onSwitchToRegister={() => setAuthView('register')} />;
  }

  // Handlers for interactions
  const handleOpenReview = (proj) => {
    setSelectedProject(proj);
    setReviewModalOpen(true);
  };

  const handleOpenDetail = (proj) => {
    setSelectedProject(proj);
    setDetailModalOpen(true);
  };

  const handleProjectChanged = () => {
    fetchDashboardData();
  };

  return (
    <div className="min-h-screen flex bg-[#f8f9fc]">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadNotifications={unreadCount}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
        <Header
          onOpenNewProject={() => setNewProjectOpen(true)}
          onOpenNotifications={() => setNotificationDrawerOpen(true)}
          unreadCount={unreadCount}
        />

        <main className="flex-1">
          {activeTab === 'dashboard' && (
            isFaculty ? (
              <FacultyDashboard
                dashboardData={dashboardData}
                onReviewProject={handleOpenReview}
                onViewProject={handleOpenDetail}
              />
            ) : (
              <StudentDashboard
                dashboardData={dashboardData}
                onViewProject={handleOpenDetail}
              />
            )
          )}

          {(activeTab === 'projects' || activeTab === 'all-projects') && (
            <ProjectsPage
              onOpenNewProject={() => setNewProjectOpen(true)}
              onViewProject={handleOpenDetail}
              onReviewProject={handleOpenReview}
            />
          )}

          {activeTab === 'team' && <TeamsPage />}

          {activeTab === 'documents' && <DocumentsPage />}

          {(activeTab === 'reviews' || activeTab === 'feedback' || activeTab === 'pending-reviews' || activeTab === 'approved-projects') && (
            <FeedbackPage />
          )}

          {activeTab === 'notifications' && (
            <div className="px-8 pb-12">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Notification Center</h2>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <p className="text-xs text-slate-500 mb-4">All project alerts, milestone updates, and faculty comments.</p>
                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div key={n._id} className="p-3.5 bg-slate-50/70 rounded-xl border border-slate-100 text-xs">
                      <p className="font-bold text-slate-900">{n.title}</p>
                      <p className="text-slate-600 mt-0.5">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && <SettingsPage />}
        </main>
      </div>

      {/* Modals & Slide-overs */}
      <NewProjectModal
        isOpen={newProjectOpen}
        onClose={() => setNewProjectOpen(false)}
        onProjectCreated={handleProjectChanged}
      />

      <FacultyReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        project={selectedProject}
        onReviewed={handleProjectChanged}
      />

      <ProjectDetailModal
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        project={selectedProject}
        onProjectUpdated={handleProjectChanged}
      />

      <NotificationDrawer
        isOpen={notificationDrawerOpen}
        onClose={() => setNotificationDrawerOpen(false)}
        notifications={notifications}
        onRefresh={fetchNotifications}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
