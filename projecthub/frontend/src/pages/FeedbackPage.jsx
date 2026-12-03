import React, { useState, useEffect } from 'react';
import { ClipboardCheck, Star, Award, CheckCircle2 } from 'lucide-react';
import { reviewsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const FeedbackPage = () => {
  const { isFaculty } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const res = await reviewsAPI.getAll();
        if (res.data.success) {
          setReviews(res.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const defaultReviews = [
    {
      _id: 'r1',
      project: { title: 'Smart Campus Navigation' },
      faculty: { name: 'Dr. Priya Sharma', avatar: '/assets/priya_sharma.jpg' },
      status: 'Under Review',
      rating: 4.5,
      comments:
        'Dr. Priya Sharma added feedback: Thorough literature review and strong technical roadmap. Make sure indoor beacon calibrations are validated against thick concrete campus walls in Building 3.',
      strengths: 'Clear UI wireframes, sensible schema design, and modular microservices.',
      suggestedImprovements: 'Include fallback dead-reckoning algorithm for low-signal basements.',
      rubricScores: { feasibility: 4, innovation: 5, technicalDepth: 4, documentation: 4 },
      createdAt: '2026-09-07T12:00:00Z',
    },
  ];

  const list = reviews.length ? reviews : defaultReviews;

  return (
    <div className="px-8 pb-12">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Reviews & Faculty Feedback</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Detailed project evaluations, rubric scores, and mentorship recommendations.
        </p>
      </div>

      <div className="space-y-4">
        {list.map((rev) => (
          <div
            key={rev._id}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <img
                  src={rev.faculty?.avatar || '/assets/priya_sharma.jpg'}
                  alt={rev.faculty?.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-100"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{rev.faculty?.name || 'Dr. Priya Sharma'}</h3>
                  <p className="text-[11px] text-slate-400">
                    Project: <span className="font-semibold text-slate-700">{rev.project?.title || 'Smart Campus Navigation'}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  {rev.status || 'Under Review'}
                </span>
                <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-1 rounded-lg">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{rev.rating || 4.5}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-purple-50/40 p-3.5 rounded-xl border border-purple-100/60 mb-4">
              "{rev.comments}"
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-4">
              <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <p className="font-bold text-emerald-800 text-[11px] uppercase tracking-wider mb-1">Key Strengths</p>
                <p className="text-emerald-700">{rev.strengths || 'Strong architecture and UI wireframes.'}</p>
              </div>
              <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100">
                <p className="font-bold text-amber-800 text-[11px] uppercase tracking-wider mb-1">Required Revisions</p>
                <p className="text-amber-700">{rev.suggestedImprovements || 'Clarify GPS beacon calibration in low-connectivity areas.'}</p>
              </div>
            </div>

            {/* Rubrics */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Feasibility</p>
                <p className="text-sm font-extrabold text-[#5844eb]">{rev.rubricScores?.feasibility || 4}/5</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Innovation</p>
                <p className="text-sm font-extrabold text-[#5844eb]">{rev.rubricScores?.innovation || 5}/5</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Tech Depth</p>
                <p className="text-sm font-extrabold text-[#5844eb]">{rev.rubricScores?.technicalDepth || 4}/5</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Documentation</p>
                <p className="text-sm font-extrabold text-[#5844eb]">{rev.rubricScores?.documentation || 4}/5</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
