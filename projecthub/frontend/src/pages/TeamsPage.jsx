import React, { useState, useEffect } from 'react';
import { Users, UserPlus, Mail, Shield, Sparkles } from 'lucide-react';
import { teamsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const TeamsPage = () => {
  const { user } = useAuth();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('Frontend Developer');

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const res = await teamsAPI.getAll();
      if (res.data.success) {
        setTeams(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newMemberName || !newMemberEmail) return;

    try {
      const activeTeam = teams[0];
      if (!activeTeam) return;

      const res = await teamsAPI.addMember(activeTeam._id, {
        name: newMemberName,
        email: newMemberEmail,
        role: newMemberRole,
      });

      if (res.data.success) {
        setNewMemberName('');
        setNewMemberEmail('');
        setModalOpen(false);
        fetchTeams();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add member');
    }
  };

  const defaultMembers = [
    { name: 'Alex Johnson', email: 'student@university.edu', role: 'Team Lead & Full Stack Dev', avatar: '/assets/alex_johnson.jpg' },
    { name: 'Marcus Wright', email: 'marcus@university.edu', role: 'Backend & ML Engineer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
    { name: 'Emily Davis', email: 'emily@university.edu', role: 'UI/UX & Frontend Dev', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
    { name: 'Rohit Verma', email: 'rohit@university.edu', role: 'Data Engineer & QA', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
  ];

  const primaryTeam = teams[0] || {
    name: 'Innovators',
    inviteCode: 'INNOVATE-2026',
    members: defaultMembers,
  };

  let membersList = defaultMembers;
  if (primaryTeam.members && primaryTeam.members.length > 0) {
    membersList = primaryTeam.members;
  }

  return (
    <div className="px-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Team Collaboration Hub</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active Team: <span className="font-bold text-slate-800">{primaryTeam.name}</span> • Invite Code:{' '}
            <span className="font-mono bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold">
              {primaryTeam.inviteCode || 'INNOVATE-2026'}
            </span>
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center space-x-1.5 bg-[#5844eb] hover:bg-[#4935dc] text-white text-xs font-semibold px-4 py-2 rounded-xl transition shadow-sm"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Team Member</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {membersList.map((m, idx) => (
          <div
            key={m._id || idx}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col items-center text-center hover:shadow-md transition"
          >
            <img
              src={m.avatar || '/assets/alex_johnson.jpg'}
              alt={m.name}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-purple-100 mb-3"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100';
              }}
            />
            <h3 className="text-sm font-bold text-slate-900">{m.name}</h3>
            <p className="text-[11px] font-semibold text-[#5844eb] mt-0.5">{m.role || 'Contributor'}</p>
            <p className="text-[11px] text-slate-400 mt-1">{m.email}</p>

            <span className="mt-4 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Active Member
            </span>
          </div>
        ))}
      </div>

      {/* Add Member Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1">Add Team Member</h3>
            <p className="text-xs text-slate-500 mb-4">Invite a teammate to collaborate on your capstone project.</p>

            <form onSubmit={handleAddMember} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Maya Chen"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">University Email</label>
                <input
                  type="email"
                  placeholder="maya@university.edu"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Role in Project</label>
                <select
                  value={newMemberRole}
                  onChange={(e) => setNewMemberRole(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                >
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="AI / ML Engineer">AI / ML Engineer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="QA & DevOps">QA & DevOps</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-[#5844eb] text-white rounded-lg"
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
