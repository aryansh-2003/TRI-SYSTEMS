import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Trash2, Check, Activity } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import userService from '../../service/user.service';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const userData = useSelector((state) => state?.auth?.userData);
  const navigate = useNavigate();
  // useDispatch included if you need it for clearing redux state alongside localStorage
  const dispatch = useDispatch(); 

  const handleClick = async () => {
    try {
      const result = await userService.deleteUser(userData.fullname, userData.username);
      if (result) {
        localStorage.removeItem("userData");
        // dispatch(logoutAction()); // Optional: clear redux state
        navigate('/');
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* Floating System Bar Concept */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="fixed z-50 left-0 right-0 bottom-6 md:bottom-auto md:top-6 px-4 pointer-events-none flex justify-center"
      >
        <div className="pointer-events-auto w-full max-w-4xl bg-[#0b0f19]/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)] rounded-full px-4 md:px-6 py-3 flex items-center justify-between relative overflow-hidden group">
          
          {/* Subtle ambient internal glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-indigo-500/5 to-purple-500/0 pointer-events-none" />

          {/* LEFT: System / Connection Status */}
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            <div className="relative flex h-3 w-3 items-center justify-center">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${userData ? "bg-indigo-400" : "bg-slate-500"}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 shadow-[0_0_8px_currentColor] ${userData ? "bg-indigo-400 text-indigo-400" : "bg-slate-500 text-slate-500"}`}></span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 leading-none mb-0.5">
                System Status
              </span>
              {userData ? (
                <span className="text-xs md:text-sm font-medium text-slate-200 tracking-wide flex items-center gap-1.5 drop-shadow-md">
                  {userData.username} <Check size={12} className="text-indigo-400" />
                </span>
              ) : (
                <span className="text-xs md:text-sm font-light italic text-slate-400 flex items-center gap-1.5">
                  Guest Access <Activity size={12} className="text-slate-500" />
                </span>
              )}
            </div>
          </div>

          {/* RIGHT: System Actions */}
          <AnimatePresence>
            {userData && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 md:gap-3"
              >
                
                {/* Messages Button */}
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/dm")} 
                  className="flex items-center gap-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 px-3 md:px-4 py-2 rounded-full font-medium tracking-wide text-xs md:text-sm border border-indigo-500/20 transition-colors backdrop-blur-md"
                >
                  <MessageSquare size={14} className="text-indigo-400" />
                  <span className="hidden sm:inline text-indigo-100">Messages</span>
                </motion.button>

                {/* Delete/Destructive Action */}
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-transparent hover:bg-rose-500/10 text-rose-400/80 hover:text-rose-400 px-3 py-2 rounded-full font-medium border border-transparent hover:border-rose-500/20 transition-colors flex gap-2 items-center"
                    >
                      <Trash2 size={16} />
                      <span className="hidden md:inline text-xs tracking-wide">Purge</span>
                    </motion.button>
                  </AlertDialogTrigger>
                  
                  {/* Premium Dark Glassmorphic Dialog */}
                  <AlertDialogContent className="bg-[#0b0f19]/95 backdrop-blur-3xl border border-white/10 p-6 md:p-8 sm:max-w-md rounded-[2rem] shadow-[0_0_80px_rgba(0,0,0,0.8)]">
                    <AlertDialogHeader className="relative">
                      {/* Danger Glow Accent */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-rose-600/10 blur-[50px] rounded-full pointer-events-none" />
                      
                      <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 mx-auto flex items-center justify-center mb-4 relative z-10 shadow-inner">
                        <Trash2 className="w-6 h-6 text-rose-400 drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                      </div>
                      
                      <AlertDialogTitle className="text-2xl font-medium tracking-tight text-white text-center relative z-10">
                        Initiate Protocol Override?
                      </AlertDialogTitle>
                      <AlertDialogDescription className="text-sm font-light text-slate-300 text-center mt-3 leading-relaxed relative z-10">
                        This action will permanently purge your identity from the system. All connections, messages, and encrypted data will be wiped. <strong className="font-medium text-rose-300">This cannot be reversed.</strong>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    
                    <AlertDialogFooter className="mt-8 flex gap-3 w-full sm:flex-row flex-col relative z-10">
                      <AlertDialogCancel 
                        className="w-full sm:w-1/2 m-0 bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/10 font-medium tracking-wide py-5 sm:py-3 rounded-xl transition-all h-auto"
                      >
                        Abort
                      </AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={handleClick} 
                        className="w-full sm:w-1/2 m-0 bg-rose-600/80 hover:bg-rose-500 text-white font-medium tracking-wide py-5 sm:py-3 rounded-xl shadow-[0_0_15px_rgba(225,29,72,0.3)] hover:shadow-[0_0_25px_rgba(225,29,72,0.5)] border border-transparent transition-all h-auto"
                      >
                        Confirm Purge
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </motion.nav>
    </>
  );
}

export default Navbar;