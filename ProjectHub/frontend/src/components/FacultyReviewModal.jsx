import React, { useState } from 'react';
import { X, CheckCircle2, AlertTriangle, Clock, MessageSquare, Star, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { projectsAPI } from '../services/api';

export const FacultyReviewModal = ({ isOpen, onClose, project, onReviewed }) => {
  const [status, setStatus] = useState('Approved');
  const [comments, setComments] = useState(
    'Strong architectural framework and clear milestone division. Good demonstration of real-time geospatial processing.'
  );
  const [strengths, setStrengths] = useState('Comprehensive requirements analysis, clean modular UI.');
  const [improvements, setImprovements] = useState('Include offline caching fallback for low connectivity areas.');
  const [feasibility, setFeasibility] = useState(4);
  const [innovation, setInnovation] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !project) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');

      const res = await projectsAPI.review(project._id, {
        status,
        comments,
        strengths,
        suggestedImprovements: improvements,
        rubricScores: {
          feasibility: Number(feasibility),
          innovation: Number(innovation),
          technicalDepth: 4,
          documentation: 4,
        },
      });

      if (res.data.success) {
        if (status === 'Approved') {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
        onReviewed(res.data.data.project);
        onClose();
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-7 shadow-2xl border border-slate-100 relative my-8">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#5844eb] flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Faculty Project Evaluation</h2>
            <p className="text-xs text-slate-500">
              Reviewing <span className="font-bold text-slate-800">{project.title}</span> (Team:{' '}
              {project.teamName || 'Innovators'})
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Status Selection Buttons */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Decision Status *
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setStatus('Approved')}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                  status === 'Approved'
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve</span>
              </button>

              <button
                type="button"
                onClick={() => setStatus('Under Review')}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                  status === 'Under Review'
                    ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Under Review</span>
              </button>

              <button
                type="button"
                onClick={() => setStatus('Changes Requested')}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                  status === 'Changes Requested'
                    ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Request Changes</span>
              </button>
            </div>
          </div>

          {/* Rubric Evaluation */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Feasibility</span>
                <span className="text-[#5844eb] font-bold">{feasibility}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={feasibility}
                onChange={(e) => setFeasibility(e.target.value)}
                className="w-full accent-[#5844eb]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Innovation</span>
                <span className="text-[#5844eb] font-bold">{innovation}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={innovation}
                onChange={(e) => setInnovation(e.target.value)}
                className="w-full accent-[#5844eb]"
              />
            </div>
          </div>

          {/* Review Comments */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Faculty Comments & Feedback *
            </label>
            <textarea
              rows={3}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              required
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
              placeholder="Provide constructive assessment for student guidance..."
            />
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Notable Strengths
              </label>
              <input
                type="text"
                value={strengths}
                onChange={(e) => setStrengths(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Suggested Improvements
              </label>
              <input
                type="text"
                value={improvements}
                onChange={(e) => setImprovements(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#5844eb] hover:bg-[#4935dc] text-white shadow-sm transition disabled:opacity-50"
            >
              {loading ? 'Submitting Review...' : 'Submit Evaluation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
