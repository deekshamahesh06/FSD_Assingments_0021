import React, { useState } from 'react';
import { X, Sparkles, UploadCloud, Plus, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { projectsAPI } from '../services/api';

export const NewProjectModal = ({ isOpen, onClose, onProjectCreated }) => {
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('Web & AI');
  const [teamName, setTeamName] = useState('Innovators');
  const [description, setDescription] = useState('');
  const [objectives, setObjectives] = useState(
    '1. Design and develop scalable full-stack web architecture\n2. Implement secure authentication and role-based permissions\n3. Deploy with continuous integration pipeline'
  );
  const [selectedTech, setSelectedTech] = useState(['React', 'Node.js', 'Express', 'MongoDB']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const availableTech = [
    'React', 'Node.js', 'Express', 'MongoDB', 'Next.js', 'TypeScript',
    'Python', 'FastAPI', 'PyTorch', 'TensorFlow', 'PostgreSQL', 'Docker',
    'Tailwind CSS', 'AWS', 'GraphQL', 'Redis',
  ];

  const toggleTech = (tech) => {
    if (selectedTech.includes(tech)) {
      setSelectedTech(selectedTech.filter((t) => t !== tech));
    } else {
      setSelectedTech([...selectedTech, tech]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Project title and description are required.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const parsedObjectives = objectives
        .split('\n')
        .map((o) => o.replace(/^\d+[\.\)]\s*/, '').trim())
        .filter(Boolean);

      const res = await projectsAPI.create({
        title,
        tagline,
        category,
        teamName,
        description,
        objectives: parsedObjectives,
        techStack: selectedTech,
      });

      if (res.data.success) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
        onProjectCreated(res.data.data);
        onClose();
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to submit proposal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-7 shadow-2xl border border-slate-100 relative my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#5844eb] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Submit Project Proposal</h2>
            <p className="text-xs text-slate-500">
              Submit your academic capstone or semester initiative for faculty review.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Project Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Smart Campus Navigation"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition bg-white"
              >
                <option value="Web & AI">Web & AI</option>
                <option value="Mobile & Cloud">Mobile & Cloud</option>
                <option value="IoT & Embedded">IoT & Embedded</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="AR/VR">AR/VR</option>
                <option value="Blockchain">Blockchain</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Tagline / Short Summary
              </label>
              <input
                type="text"
                placeholder="e.g. Real-time indoor mapping and AR wayfinding"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Team Name
              </label>
              <input
                type="text"
                placeholder="e.g. Innovators"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Project Description *
            </label>
            <textarea
              rows={3}
              placeholder="Describe the problem, proposed solution, and expected academic outcome..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Key Objectives (One per line)
            </label>
            <textarea
              rows={2}
              value={objectives}
              onChange={(e) => setObjectives(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
            />
          </div>

          {/* Tech Stack Selector */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Technology Stack
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableTech.map((tech) => {
                const selected = selectedTech.includes(tech);
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTech(tech)}
                    className={`text-xs px-3 py-1 rounded-lg border font-medium transition flex items-center space-x-1 ${
                      selected
                        ? 'bg-[#5844eb] text-white border-[#5844eb]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3 stroke-[3]" />}
                    <span>{tech}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#5844eb] hover:bg-[#4935dc] text-white shadow-sm transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Proposal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
