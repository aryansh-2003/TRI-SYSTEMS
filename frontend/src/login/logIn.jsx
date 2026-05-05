import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import adminService from '../../service/admin.service.js';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showForgotPopup, setShowForgotPopup] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    
    try {
      await adminService.login(formData.email, formData.password);
      navigate('/admin/leads');
    } catch (error) {
      console.error(error);
      setErrorMsg('Invalid credentials or server error.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center relative overflow-hidden px-4 font-sans selection:bg-indigo-500/30">
      
      {/* --- Subtle Ambient Background (Not overly technical, just clean lighting) --- */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* --- Main Login Card --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="group mb-8 flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
          Return to Site
        </button>

        {/* Glassmorphic Container */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden">
          
          {/* Top Gradient Edge */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />

          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-inner">
              <ShieldCheck className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.4)]" />
            </div>
            <h1 className="text-2xl font-semibold text-white tracking-tight mb-2">Admin Portal</h1>
            <p className="text-sm text-slate-400 font-light">
              Secure access for authorized personnel only.
            </p>
            {errorMsg && (
              <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                {errorMsg}
              </div>
            )}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 ml-1">
                Admin Email
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type="email" 
                  required
                  placeholder="admin@trisystems.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-900/50 border border-slate-700/50 focus:border-indigo-500/50 outline-none rounded-xl px-4 pl-11 py-3.5 text-white placeholder-slate-600 transition-all focus:bg-slate-800/80 focus:shadow-[0_0_20px_rgba(99,102,241,0.1)] text-sm"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  Password
                </label>
                <button 
                  type="button"
                  onClick={() => setShowForgotPopup(true)}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-slate-900/50 border border-slate-700/50 focus:border-indigo-500/50 outline-none rounded-xl px-4 pl-11 py-3.5 text-white placeholder-slate-600 transition-all focus:bg-slate-800/80 focus:shadow-[0_0_20px_rgba(99,102,241,0.1)] text-sm tracking-widest font-medium"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full relative overflow-hidden rounded-xl group font-semibold tracking-wide py-4 mt-8 transition-all duration-300 disabled:opacity-80 z-10 text-white shadow-lg border border-white/5"
            >
              {/* Button Background & Hover Effect */}
              <div className="absolute inset-0 bg-indigo-600 transition-opacity duration-300 group-hover:opacity-90 opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-white/20 to-purple-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
              
              <div className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white/80" />
                    <span className="text-sm uppercase tracking-wider text-white/90">Authenticating...</span>
                  </>
                ) : (
                  <span className="text-sm uppercase tracking-wider">Sign In</span>
                )}
              </div>
            </button>

          </form>
        </div>

        {/* Footer Text */}
        <p className="text-center text-[11px] text-slate-500 mt-8 font-medium tracking-wide uppercase">
          TRI Integrated Systems © {new Date().getFullYear()}
        </p>
      </motion.div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgotPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-slate-900 border border-slate-700/50 rounded-2xl p-6 max-w-sm w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
              <h3 className="text-lg font-medium text-white mb-2">Password Recovery</h3>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                For security purposes, automated password resets are disabled for Admin accounts. Please contact the IT department directly to request a credential reset.
              </p>
              <button 
                onClick={() => setShowForgotPopup(false)}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
              >
                Understood
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}