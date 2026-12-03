import React from 'react';
import { X, Bell, Check, CheckCheck } from 'lucide-react';
import { notificationsAPI } from '../services/api';

export const NotificationDrawer = ({ isOpen, onClose, notifications = [], onRefresh }) => {
  if (!isOpen) return null;

  const handleMarkAll = async () => {
    try {
      await notificationsAPI.markRead('all');
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  const defaultNotifications = [
    {
      _id: 'n1',
      title: 'Faculty Feedback Received',
      message: 'Dr. Priya Sharma provided detailed review notes on your Smart Campus Navigation proposal.',
      type: 'feedback',
      isRead: false,
    },
    {
      _id: 'n2',
      title: 'Milestone Progress Approved',
      message: 'Phase 3 "Docs Uploaded" was accepted for evaluation.',
      type: 'status_change',
      isRead: false,
    },
  ];

  const items = notifications.length ? notifications : defaultNotifications;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-sm bg-white shadow-2xl border-l border-slate-100 flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-[#5844eb]" />
                <h3 className="text-base font-bold text-slate-900">Notifications</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 flex items-center justify-between bg-slate-50/70 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-600">{items.length} Updates</span>
              <button
                onClick={handleMarkAll}
                className="text-xs font-bold text-[#5844eb] hover:underline flex items-center space-x-1"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark all as read</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100 max-h-[calc(100vh-140px)] overflow-y-auto">
              {items.map((notif, idx) => (
                <div
                  key={notif._id || idx}
                  className={`p-4 hover:bg-slate-50 transition ${
                    !notif.isRead ? 'bg-purple-50/20' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <h4 className="text-xs font-bold text-slate-900 mb-1">{notif.title}</h4>
                    {!notif.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#5844eb] shrink-0 mt-1" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">{notif.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
