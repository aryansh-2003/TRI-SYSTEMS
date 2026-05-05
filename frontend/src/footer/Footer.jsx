import React from 'react';
import { Heart, Instagram, Twitter, Linkedin, Send, ArrowUp, Cloud, Zap, Navigation, Facebook, Sparkle } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
      <footer className="relative z-10 border-t border-white/5 bg-[#080d1a] pt-12 pb-8 overflow-hidden">
        {/* Subtle Ambient Footer Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[150px] bg-indigo-900/10 blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            
            {/* Left: Brand & Copyright */}
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex items-center gap-2">
                <Sparkle className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-bold tracking-[0.2em] text-white uppercase drop-shadow-md">
                  TRI Systems
                </span>
              </div>
              <p className="text-[10px] md:text-xs font-semibold text-slate-600 uppercase tracking-widest">
                © {new Date().getFullYear()} TRI Integrated Systems. All rights reserved globally.
              </p>
            </div>

            {/* Right: Links & Admin Access */}
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              <div className="flex items-center gap-6 text-[10px] md:text-xs font-semibold text-slate-500 uppercase tracking-widest">
                <a href="#" className="hover:text-indigo-400 transition-colors duration-300">Privacy Policy</a>
                <a href="#" className="hover:text-indigo-400 transition-colors duration-300">Terms</a>
              </div>
              
              {/* Admin Login Button */}
              <button 
                type="button"
                className="group relative flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/40 border border-slate-700/60 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-300 backdrop-blur-md overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.2)]"
                onClick={() => { /* Add your admin routing/logic here */ }}
              >
                {/* Button Hover Glow Sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-indigo-500/20 to-purple-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                
                {/* Inline SVG Lock Icon to avoid import requirements */}
                <svg 
                  className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-300 transition-colors duration-300 z-10 relative drop-shadow-md" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors duration-300 z-10 relative drop-shadow-md">
                  System Admin
                </span>
              </button>
            </div>

          </div>
        </div>
      </footer>
  );
};

export default Footer;