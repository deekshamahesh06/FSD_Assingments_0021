import React, { useState } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  Sparkles,
  KeyRound,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

export const LoginPage = ({ onSwitchToRegister }) => {
  const { login, googleLogin } = useAuth();
  const [role, setRole] = useState('student'); // 'student' | 'faculty'
  const [email, setEmail] = useState('student@university.edu');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setError('');
    if (newRole === 'student') {
      setEmail('student@university.edu');
      setPassword('password123');
    } else {
      setEmail('faculty@university.edu');
      setPassword('password123');
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await login(email, password, role);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setError('');
      await googleLogin(role);
    } catch (err) {
      setError(err.response?.data?.message || 'Google sign in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    try {
      const res = await authAPI.forgotPassword(forgotEmail);
      setForgotSuccess(res.data.message || 'Reset link sent!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to process password reset');
    }
  };

  const isStudent = role === 'student';

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#fcfcfd]">
      {/* Left Banner: Deep Purple Tech Theme matching Figma */}
      <div className="lg:w-1/2 mesh-tech-bg p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative text-white">
        <div className="mesh-grid-lines" />

        <div className="relative z-10">
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">ProjectHub</span>
          </div>

          {/* Heading & Subtitle based on active role */}
          <div className="max-w-md">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
              {isStudent ? 'Build projects.' : 'Guide projects.'}
              <br />
              <span className="text-purple-300">Shape the future.</span>
            </h1>

            <p className="text-sm sm:text-base text-purple-200/80 mb-8 leading-relaxed font-normal">
              {isStudent
                ? 'Submit proposals, collaborate with teams, and bring your project ideas to life with faculty guidance.'
                : 'Review student proposals, provide feedback, and guide projects from idea to successful completion.'}
            </p>

            {/* Checklist */}
            <div className="space-y-3.5 mb-10">
              {isStudent ? (
                <>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-300 shrink-0" />
                    <span>Submit Project Proposals</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-300 shrink-0" />
                    <span>Collaborate with Teams</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-300 shrink-0" />
                    <span>Track Project Progress</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-300 shrink-0" />
                    <span>Review Project Proposals</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-300 shrink-0" />
                    <span>Provide Faculty Feedback</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-300 shrink-0" />
                    <span>Track Student Progress</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Tech Illustration */}
        <div className="relative z-10 mt-8 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#1d0b3c]/60 backdrop-blur-md">
          <img
            src="/assets/login_illustration.jpg"
            alt="ProjectHub Platform Workspace"
            className="w-full h-48 sm:h-64 object-cover object-top opacity-95 hover:opacity-100 transition duration-300"
          />
        </div>
      </div>

      {/* Right Section: Sign In Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-slate-100">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {isStudent ? 'Welcome back, Student' : 'Welcome back, Faculty'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {isStudent
                ? 'Sign in to your ProjectHub student account.'
                : 'Sign in to your ProjectHub faculty account.'}
            </p>
          </div>

          {/* Segmented Toggle Tabs matching Figma */}
          <div className="bg-[#f1f3f9] p-1 rounded-xl flex items-center mb-6">
            <button
              type="button"
              onClick={() => handleRoleChange('student')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                isStudent
                  ? 'bg-[#5046e5] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('faculty')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                !isStudent
                  ? 'bg-[#5046e5] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Faculty / Guide
            </button>
          </div>

          {/* Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center space-x-2 transition shadow-sm mb-5 disabled:opacity-60"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-5">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-3 text-[11px] text-slate-400 absolute">
              {isStudent ? 'or sign in with student email' : 'or sign in with faculty email'}
            </span>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium leading-relaxed">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                placeholder={isStudent ? 'student@university.edu' : 'faculty@university.edu'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/90 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#5046e5] transition"
              />
              <p className="text-[10px] text-slate-400 mt-1">
                Use the email address registered to your account. Sign up first if you are new.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  PASSWORD
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-[11px] font-semibold text-[#5046e5] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/90 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#5046e5] transition pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Primary Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#5046e5] hover:bg-[#4338ca] text-white rounded-xl text-xs font-bold transition shadow-sm hover:shadow flex items-center justify-center space-x-1.5 active:scale-95 disabled:opacity-60"
            >
              <span>{loading ? 'Signing in...' : 'Sign In'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-slate-500">
            {isStudent ? (
              <p>
                Don't have a student account?{' '}
                <button
                  onClick={onSwitchToRegister}
                  className="font-bold text-[#5046e5] hover:underline"
                >
                  Sign up free
                </button>
              </p>
            ) : (
              <p>
                Don't have a faculty account?{' '}
                <span className="font-bold text-[#5046e5] cursor-pointer hover:underline">
                  Contact Administrator
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setForgotOpen(false);
                setForgotSuccess('');
              }}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-slate-900 mb-1">Reset Password</h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter your university email to receive password recovery instructions.
            </p>
            {forgotSuccess ? (
              <div className="p-3 bg-emerald-50 text-emerald-700 text-xs rounded-xl mb-4">
                {forgotSuccess}
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-3">
                <input
                  type="email"
                  placeholder="student@university.edu"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-[#5046e5] text-white text-xs font-bold rounded-xl"
                >
                  Send Reset Link
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
