import React, { useState } from 'react';
import { Bell, HelpCircle, ChevronDown, Plus, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Header = ({ onOpenNewProject, onOpenNotifications, unreadCount = 2 }) => {
  const { user, isFaculty, isStudent, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const firstName = user?.name ? user.name.split(' ')[0] : 'User';

  return (
    <header className="px-8 pt-8 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Left Greeting */}
      <div>
        <h1 className="text-2xl md:text-[28px] font-bold text-slate-900 tracking-tight flex items-center gap-2">
          {isFaculty ? `Good morning, ${user?.name || 'Dr. Priya Sharma'}` : `Good morning, ${firstName}`}
          <span className="text-2xl">👋</span>
        </h1>
        <p className="text-slate-500 text-sm mt-0.5 font-normal">
          {isFaculty
            ? "Here's an overview of your student projects and reviews."
            : "Here's what's happening with your projects today."}
        </p>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3 self-end md:self-auto">
        {isStudent && (
          <button
            onClick={onOpenNewProject}
            className="hidden sm:inline-flex items-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Submit Proposal</span>
          </button>
        )}

        {/* Notifications Icon Button */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2.5 text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-full transition shadow-sm"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
          )}
        </button>

        {/* Help Icon Button */}
        <button
          onClick={() => setHelpOpen(!helpOpen)}
          className="p-2.5 text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-full transition shadow-sm"
          title="Help & Shortcuts"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* User Pill Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-2 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-full py-1.5 pl-1.5 pr-3 shadow-sm transition"
          >
            <img
              src={user?.avatar || (isFaculty ? '/assets/priya_sharma.jpg' : '/assets/alex_johnson.jpg')}
              alt={user?.name}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100';
              }}
            />
            <span className="text-xs font-medium text-slate-800">{user?.name || 'Alex Johnson'}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{user?.name}</p>
                <p className="text-[11px] text-slate-500">{user?.email}</p>
                <span className="inline-block mt-1 text-[10px] font-semibold uppercase px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full">
                  {user?.role}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-1">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    logout();
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center space-x-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-2">ProjectHub Quick Guide</h3>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Welcome to ProjectHub. Use this portal to submit academic proposals, collaborate with team members, upload milestone documents, and receive faculty evaluations.
            </p>
            <div className="space-y-2.5 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Signed-in user:</span>
              <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border max-w-[180px] truncate">{user?.email || 'projecthub-user@local-device'}</span>
              </div>
              <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Role:</span>
              <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border">{user?.role || (isFaculty ? 'faculty' : 'student')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">Default Password:</span>
                <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border">password123</span>
              </div>
            </div>
            <button
              onClick={() => setHelpOpen(false)}
              className="mt-5 w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2.5 rounded-xl transition"
            >
              Got it, close
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
