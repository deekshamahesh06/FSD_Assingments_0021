import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  FileText,
  ClipboardCheck,
  Bell,
  Settings,
  GraduationCap,
  Clock,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar = ({ activeTab, setActiveTab, unreadNotifications = 2 }) => {
  const { user, isFaculty, logout } = useAuth();

  const studentNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'My Projects', icon: FolderKanban },
    { id: 'team', label: 'My Team', icon: Users },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'reviews', label: 'Reviews & Feedback', icon: ClipboardCheck },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifications },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const facultyNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'all-projects', label: 'All Projects', icon: FolderKanban },
    { id: 'pending-reviews', label: 'Pending Reviews', icon: Clock, badge: '4', badgeColor: 'bg-amber-500' },
    { id: 'approved-projects', label: 'Approved Projects', icon: CheckCircle2 },
    { id: 'feedback', label: 'Feedback', icon: ClipboardCheck },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifications },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const navItems = isFaculty ? facultyNavItems : studentNavItems;

  return (
    <aside className="w-64 min-h-screen sidebar-gradient flex flex-col justify-between text-white border-r border-[#2d125e] shrink-0 select-none">
      <div>
        {/* Brand Header */}
        <div className="px-6 py-6 flex items-center space-x-3 border-b border-white/5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6366f1] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-indigo-900/40">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              ProjectHub
            </span>
            <span className="block text-[10px] text-purple-300/70 uppercase tracking-widest font-semibold">
              Academic Portal
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="px-3 py-5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-[#3e1f82] text-white shadow-inner border border-purple-500/30'
                    : 'text-purple-200/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-purple-300' : 'text-purple-300/70 group-hover:text-purple-200'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full text-white ${
                      item.badgeColor || 'bg-brand-600'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Area with User Profile */}
      <div className="p-4 space-y-3 border-t border-white/5">
        {/* User Profile Badge matching Figma screenshot */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/5">
          <div className="flex items-center space-x-3 min-w-0">
            <img
              src={user?.avatar || (isFaculty ? '/assets/priya_sharma.jpg' : '/assets/alex_johnson.jpg')}
              alt={user?.name || 'User'}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-purple-400/30 shrink-0"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100';
              }}
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user?.name || 'Alex Johnson'}</p>
              <p className="text-[11px] text-purple-300/70 truncate">
                {isFaculty ? 'Faculty / Guide' : 'Student Account'}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            title="Log out"
            className="p-1.5 text-purple-300 hover:text-rose-400 hover:bg-white/5 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
