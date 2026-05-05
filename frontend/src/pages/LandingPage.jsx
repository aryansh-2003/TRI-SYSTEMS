import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Code2, PenTool, Share2, Video, MessageSquare, Megaphone, ArrowRight, Loader2, Sparkles, Globe, TrendingUp, Mail, Send, Activity, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import leadService from '../../service/lead.service.js';

const ParticleNetworkCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const mouse = { x: null, y: null, radius: 150 };

    const handleMouseMove = (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    });

    class Particle {
      constructor(x, y, dx, dy, size, color) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.size = size;
        this.color = color;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
      }
      update() {
        if (this.x > canvas.width || this.x < 0) this.dx = -this.dx;
        if (this.y > canvas.height || this.y < 0) this.dy = -this.dy;
        if (mouse.x != null && mouse.y != null) {
          let distx = mouse.x - this.x;
          let disty = mouse.y - this.y;
          let distance = Math.sqrt(distx * distx + disty * disty);
          if (distance < mouse.radius) {
            this.x -= distx * 0.02;
            this.y -= disty * 0.02;
          }
        }
        this.x += this.dx;
        this.y += this.dy;
        this.draw();
      }
    }

    const init = () => {
      particles = [];
      const particleCount = (canvas.width * canvas.height) / 12000;
      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 2;
        const x = Math.random() * innerWidth;
        const y = Math.random() * innerHeight;
        const dx = (Math.random() - 0.5) * 0.8;
        const dy = (Math.random() - 0.5) * 0.8;
        const color = Math.random() > 0.5 ? 'rgba(99, 102, 241, 0.8)' : 'rgba(59, 130, 246, 0.8)';
        particles.push(new Particle(x, y, dx, dy, size, color));
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 102, 241, ${1 - distance / 120})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.closePath();
          }
        }
      }
    };

    init();
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-auto opacity-70" />;
};

const MagneticButton = ({ children, onClick, className = '' }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className={`relative group overflow-hidden rounded-full ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-70 group-hover:opacity-100 transition-opacity duration-500 blur-md" />
      <div className="relative flex items-center justify-center gap-2 px-8 py-4 bg-[#0a0f1d]/90 backdrop-blur-md rounded-full border border-white/10 group-hover:border-indigo-400/50 transition-colors duration-500 text-white font-medium">
        {children}
      </div>
    </motion.button>
  );
};

/* =========================================
   3. ABSTRACT BENTO BOX VISUALIZERS
   ========================================= */

const WebEcosystemGraphic = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden mask-fade-out">
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-10 right-4 w-56 sm:w-64 h-48 border border-blue-400/30 rounded-xl bg-blue-900/10 backdrop-blur-md transform rotate-[-15deg] shadow-[0_0_40px_rgba(59,130,246,0.2)] flex flex-col p-4 gap-2 z-10"
    >
      <div className="w-1/3 h-2 bg-blue-300/60 rounded-full" />
      <div className="w-full h-12 bg-white/5 rounded-md mt-2" />
      <div className="w-2/3 h-12 bg-white/5 rounded-md" />
    </motion.div>
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -bottom-2 -right-8 w-64 h-48 border border-indigo-500/30 rounded-xl bg-indigo-900/10 backdrop-blur-md transform rotate-[5deg] shadow-[0_0_40px_rgba(99,102,241,0.2)] flex flex-col p-4 gap-3 z-0"
    >
      <div className="w-1/4 h-2 bg-indigo-300/70 rounded-full" />
      <div className="grid grid-cols-2 gap-2 mt-2">
        <div className="w-full h-8 bg-white/10 rounded-sm" />
        <div className="w-full h-8 bg-white/10 rounded-sm" />
      </div>
      <div className="w-full h-16 bg-gradient-to-r from-indigo-400/20 to-transparent rounded-md mt-auto" />
    </motion.div>
  </div>
);

const IdentityGraphic = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-80 flex items-center justify-center pl-10 pt-10">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute w-32 h-32 rounded-full border-[1.5px] border-dashed border-blue-400/40"
    />
    <div className="absolute w-24 h-24 rounded-full border border-indigo-500/30 bg-gradient-to-br from-blue-400/10 to-indigo-500/10 backdrop-blur-sm" />
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute w-12 h-12 rounded-full bg-blue-400/20 blur-xl"
    />
  </div>
);

const OmnichannelGraphic = () => (
  <div className="absolute inset-0 z-0 overflow-hidden flex items-center justify-center pointer-events-none pt-12 pl-12">
    {[1, 2, 3].map((i) => (
      <motion.div
        key={i}
        animate={{ scale: [1, 4], opacity: [0.6, 0] }}
        transition={{ duration: 3, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}
        className="absolute w-10 h-10 border-[1.5px] border-indigo-300/40 rounded-full"
      />
    ))}
    <div className="absolute w-5 h-5 bg-indigo-400 rounded-full shadow-[0_0_20px_#818cf8] z-10" />
    <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute w-32 h-32 border border-blue-400/20 rounded-full border-t-transparent" />
  </div>
);

const ContentGraphic = () => (
  <div className="absolute right-4 bottom-8 w-40 flex flex-col gap-2 pointer-events-none opacity-90 z-0">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ width: "20%" }}
        animate={{ width: ["20%", `${60 + Math.random() * 40}%`, "20%"] }}
        transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
        className="h-2 bg-gradient-to-r from-blue-500/60 to-indigo-400/40 rounded-full"
      />
    ))}
  </div>
);

const AutomationGraphic = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-80 mt-10">
    <svg className="w-full h-full text-indigo-400 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
      <motion.path
        initial={{ strokeDasharray: "5, 10", strokeDashoffset: 100 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        d="M -20,60 Q 30,10 60,70 T 120,40"
        fill="transparent"
        stroke="currentColor"
        strokeWidth="2"
        className="drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]"
      />
      <circle cx="60" cy="70" r="5" className="fill-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
      <motion.circle
        animate={{ scale: [1, 2.5], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        cx="60" cy="70" r="5"
        className="stroke-blue-400 fill-transparent stroke-2"
      />
    </svg>
  </div>
);

const DominationGraphic = () => (
  <div className="absolute right-0 bottom-0 w-full h-[180%] z-0 pointer-events-none transform translate-y-10 pl-20 opacity-80">
    <svg viewBox="0 0 400 200" className="w-full h-full text-indigo-400 overflow-visible" preserveAspectRatio="none">
      <defs>
        <linearGradient id="glowGrd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M -50,150 Q 150,50 250,100 T 500,10 L 500,250 L -50,250 Z" fill="url(#glowGrd)" />
      <motion.path
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" }}
        d="M -50,150 Q 150,50 250,100 T 500,10"
        fill="transparent"
        stroke="#818cf8"
        strokeWidth="3"
        className="drop-shadow-[0_0_12px_rgba(129,140,248,0.6)]"
      />
    </svg>
  </div>
);

const StructureSystemGraphic = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-60 flex items-center justify-center mask-fade-out">
    {/* Moving dotted grid */}
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
    
    <div className="relative w-full max-w-6xl h-full flex items-center justify-center">
      {/* Left abstract block */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, -2, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex absolute left-[5%] top-[15%] w-64 h-48 border border-indigo-500/20 rounded-2xl bg-slate-900/40 backdrop-blur-md shadow-[0_0_30px_rgba(99,102,241,0.1)] flex-col p-6 gap-4"
      >
        <div className="w-1/2 h-2 bg-indigo-400/40 rounded-full" />
        <div className="w-full h-12 bg-white/5 rounded-lg border border-white/5" />
        <div className="flex gap-2">
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
        </div>
      </motion.div>

      {/* Right abstract block */}
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, 2, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex absolute right-[5%] bottom-[15%] w-72 h-56 border border-blue-500/20 rounded-2xl bg-slate-900/40 backdrop-blur-md shadow-[0_0_30px_rgba(59,130,246,0.1)] flex-col p-6 gap-3"
      >
        <div className="w-1/3 h-2 bg-blue-400/40 rounded-full" />
        <div className="w-full h-16 border border-white/10 rounded-lg flex items-center px-4 gap-3">
           <div className="w-6 h-6 rounded-full bg-blue-500/20" />
           <div className="w-full h-2 bg-white/10 rounded-full" />
        </div>
        <div className="w-full h-16 border border-white/10 rounded-lg flex items-center px-4 gap-3">
           <div className="w-6 h-6 rounded-full bg-indigo-500/20" />
           <div className="w-full h-2 bg-white/10 rounded-full" />
        </div>
      </motion.div>

      {/* Connecting animated SVG lines between them */}
      <svg className="absolute inset-0 w-full h-full" overflow="visible">
        <motion.path
          initial={{ strokeDasharray: "10, 20", strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          d="M 20% 50% Q 50% 20% 80% 60%"
          fill="none"
          stroke="rgba(99,102,241,0.3)"
          strokeWidth="2"
          className="drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]"
        />
        <motion.path
          initial={{ strokeDasharray: "5, 15", strokeDashoffset: -500 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          d="M 25% 60% Q 50% 80% 75% 45%"
          fill="none"
          stroke="rgba(59,130,246,0.3)"
          strokeWidth="2"
          className="drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        />
      </svg>
      
      {/* Central glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" 
      />
    </div>
  </div>
);

const BentoCard = ({ title, icon: Icon, spanClass, delay, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay }}
    className={`group relative overflow-hidden rounded-3xl bg-slate-900/40 border border-slate-700/50 shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:bg-slate-800/60 transition-all duration-500 flex flex-col justify-between backdrop-blur-xl ${spanClass}`}
  >
    <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500/10 rounded-full blur-[80px] group-hover:bg-blue-400/30 transition-colors duration-500 z-0 pointer-events-none" />
    <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-500/10 rounded-full blur-[80px] group-hover:bg-indigo-400/30 transition-colors duration-500 z-0 pointer-events-none" />

    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity duration-700">
      {children}
    </div>

    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/80 to-transparent z-0 pointer-events-none h-full top-[40%]" />

    <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
      <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 group-hover:border-blue-400/40 group-hover:bg-blue-500/10 transition-all duration-300 backdrop-blur-md">
        <Icon className="w-6 h-6 text-indigo-400 group-hover:text-blue-300 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)] transition-colors" />
      </div>
      <h3 className="text-xl md:text-2xl font-medium tracking-tight text-white mt-auto pr-4 z-10">
        {title}
      </h3>
    </div>
  </motion.div>
);

export default function TRILandingPage() {
  const navigate = useNavigate();
  const approachRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: approachRef, offset: ["start end", "center center"] });
  const approachOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const approachY = useTransform(scrollYProgress, [0, 0.8], [50, 0]);

  const [formState, setFormState] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNo: ''
  });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormState('loading');
    try {
      await leadService.createLead(formData.name, formData.email, formData.phoneNo);
      setFormState('success');
      setTimeout(() => {
        setFormState('idle');
        setFormData({ name: '', email: '', phoneNo: '' });
      }, 3000);
    } catch (error) {
      console.error(error);
      setFormState('idle');
    }
  };

  return (
    <div className="bg-[#0b0f19] min-h-screen text-slate-300 font-sans selection:bg-indigo-500/30 overflow-x-hidden relative">
      <div className="fixed top-0 left-1/4 w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[40vw] h-[40vw] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* OVERVIEW / HERO */}
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
           <ParticleNetworkCanvas />
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0f19]/60 to-[#0b0f19] z-10 pointer-events-none" />
        </div>
        <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-8">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-xs sm:text-sm font-medium tracking-[0.1em] text-indigo-100 uppercase">Technology, Research & Intelligence</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-5xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 max-w-5xl leading-[1.05] mb-6 drop-shadow-lg">
            Visibility alone is not enough. <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-400 to-fuchsia-300 italic font-medium drop-shadow-[0_0_15px_rgba(99,102,241,0.2)]">Systems drive growth.</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-lg md:text-xl lg:text-2xl text-slate-400 max-w-3xl font-light mb-8 leading-relaxed">
            <strong className="text-white font-medium">TRI is a system-driven company.</strong> We operate at the intersection of digital media, marketing, and intelligent systems—helping businesses build a strong, scalable, and result-oriented digital presence.
          </motion.p>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-base md:text-lg text-indigo-200/70 max-w-2xl font-light mb-12">
            Businesses need structure, clarity, and systems that convert effort into measurable growth.
          </motion.p>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
            <MagneticButton onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
              <span className="text-sm font-semibold uppercase tracking-[0.05em] text-white">Explore the System</span>
              <ArrowRight className="w-4 h-4 text-blue-300" />
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section ref={approachRef} className="py-24 sm:py-32 relative z-10 flex items-center border-y border-white/[0.05] bg-[#0d121f]">
        <div className="container mx-auto px-6">
          <motion.div style={{ opacity: approachOpacity, y: approachY }} className="max-w-5xl mx-auto text-center">
            <h2 className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-6">Our Approach</h2>
            <p className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight leading-normal text-white/90 mb-10">
              At TRI, we don't believe in random execution. We focus on building integrated digital ecosystems where <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-fuchsia-400 font-semibold border-b-[3px] border-indigo-500/30 pb-1">content, strategy, and technology</span> work together.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto mt-16">
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4"><Globe className="text-blue-400 w-5 h-5"/></div>
                <h3 className="text-white text-lg font-medium mb-2">Attract the right audience</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Precision targeting to bring in high-quality traffic.</p>
              </div>
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4"><TrendingUp className="text-indigo-400 w-5 h-5"/></div>
                <h3 className="text-white text-lg font-medium mb-2">Build brand authority</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Position your brand as an industry leader.</p>
              </div>
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center mb-4"><Activity className="text-rose-400 w-5 h-5"/></div>
                <h3 className="text-white text-lg font-medium mb-2">Generate consistent leads</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Convert visibility into tangible, consistent results.</p>
              </div>
            </div>
            
            <p className="mt-12 text-slate-400 text-lg italic">Every action is backed by research and executed with precision.</p>
          </motion.div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="mb-16 flex flex-col md:flex-row md:justify-between items-start md:items-end gap-6 border-l-[3px] border-indigo-500 pl-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">What We Do</h2>
              <p className="text-slate-400 text-sm max-w-lg mt-4 leading-relaxed font-light text-base md:text-lg">We provide end-to-end digital solutions. Each service is designed as part of a larger system—not in isolation.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
            <BentoCard title="Website Development" icon={Code2} spanClass="lg:col-span-1" delay={0.1}>
              <WebEcosystemGraphic />
            </BentoCard>
            <BentoCard title="Brand & Brochure Design" icon={PenTool} spanClass="lg:col-span-1" delay={0.2}>
              <IdentityGraphic />
            </BentoCard>
            <BentoCard title="Social Media Management" icon={Share2} spanClass="lg:col-span-1" delay={0.3}>
              <OmnichannelGraphic />
            </BentoCard>
            <BentoCard title="Video Editing & Reels" icon={Video} spanClass="lg:col-span-1" delay={0.4}>
              <ContentGraphic />
            </BentoCard>
            <BentoCard title="WhatsApp Marketing Systems" icon={MessageSquare} spanClass="lg:col-span-1" delay={0.5}>
              <AutomationGraphic />
            </BentoCard>
            <BentoCard title="Paid Advertising (Google & Meta)" icon={Megaphone} spanClass="lg:col-span-1" delay={0.6}>
              <DominationGraphic />
            </BentoCard>
          </div>
        </div>
      </section>
      
      {/* WHY TRI EXISTS */}
      <section className="py-32 relative z-10 border-y border-white/5 bg-slate-900/30 overflow-hidden min-h-[60vh] flex items-center">
        <StructureSystemGraphic />
        
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 tracking-tight drop-shadow-md">Why TRI Exists</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-2xl md:text-3xl text-slate-300 font-light leading-relaxed mb-8 drop-shadow-md">
              Most businesses struggle not because of lack of effort—but <br className="hidden md:block" />
              <span className="relative inline-block mt-2 md:mt-0">
                <span className="relative z-10 text-indigo-400 font-medium">lack of structure.</span>
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                  className="absolute bottom-0 left-0 h-[2px] bg-indigo-500/50"
                />
              </span>
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto font-light drop-shadow-md bg-[#0b0f19]/40 backdrop-blur-sm p-4 md:p-6 rounded-2xl border border-white/5 inline-block">
              Scattered strategies and inconsistent execution limit growth. TRI exists to bring clarity, consistency, and intelligent systems that drive real outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WHO WE WORK WITH - HI FI HORIZONTAL CARDS */}
      <section className="py-32 relative z-10 bg-[#0b0f19]">
        {/* Background glow lines */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -1000], 
                opacity: [0, 1, 0] 
              }}
              transition={{ 
                duration: 5 + Math.random() * 10, 
                repeat: Infinity, 
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute bottom-0 w-[1px] h-32 bg-gradient-to-t from-transparent via-indigo-500 to-transparent"
              style={{ left: `${Math.random() * 100}%` }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-md"
            >
              Who We Work With
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto"
            >
              We don't take on every project. We partner with entities ready for structural change and exponential growth.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: 'Startups', 
                desc: 'From zero to one, we build your digital foundation to scale rapidly without technical debt.',
                color: 'from-blue-600 to-cyan-500',
                icon: <Activity className="w-6 h-6 text-white" />,
                number: '01'
              },
              { 
                name: 'Local Businesses', 
                desc: 'Dominating your local market with targeted precision, authority, and intelligent funnels.',
                color: 'from-indigo-600 to-purple-500',
                icon: <Globe className="w-6 h-6 text-white" />,
                number: '02'
              },
              { 
                name: 'Creators', 
                desc: 'Monetizing attention and building independent, scalable digital product empires.',
                color: 'from-rose-600 to-orange-500',
                icon: <Sparkles className="w-6 h-6 text-white" />,
                number: '03'
              },
              { 
                name: 'Growing Brands', 
                desc: 'Streamlining systems to break through revenue plateaus and expand into new markets.',
                color: 'from-emerald-600 to-teal-500',
                icon: <TrendingUp className="w-6 h-6 text-white" />,
                number: '04'
              }
            ].map((client, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="w-full group perspective-1000 h-full"
              >
                <div className="w-full h-full rounded-[2rem] bg-[#0a0f1d]/90 backdrop-blur-3xl border border-white/10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden relative transition-transform duration-500 hover:-translate-y-2 flex flex-col">
                  {/* Vibrant glow background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none`} />
                  <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-all duration-700 pointer-events-none" />
                  
                  {/* Abstract shape representing the client type */}
                  <div className="w-full flex justify-center items-center relative z-10 h-48 border-b border-white/5 bg-black/20 overflow-hidden pointer-events-none">
                     {idx === 0 && (
                       <div className="relative w-32 h-32 flex items-center justify-center">
                         <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute w-full h-full border-[2px] border-dashed border-cyan-500/40 rounded-full" />
                         <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute w-3/4 h-3/4 border-[1px] border-blue-500/50 rounded-full" />
                         <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full shadow-[0_0_30px_rgba(34,211,238,0.6)]" />
                       </div>
                     )}
                     {idx === 1 && (
                       <div className="relative w-32 h-32 flex items-center justify-center">
                          <motion.div animate={{ scale: [1, 2], opacity: [0.8, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }} className="absolute w-12 h-12 border-2 border-purple-500/60 rounded-full" />
                          <motion.div animate={{ scale: [1, 2], opacity: [0.8, 0] }} transition={{ duration: 2.5, delay: 0.8, repeat: Infinity, ease: "easeOut" }} className="absolute w-12 h-12 border-2 border-indigo-500/60 rounded-full" />
                          <motion.div animate={{ scale: [1, 2], opacity: [0.8, 0] }} transition={{ duration: 2.5, delay: 1.6, repeat: Infinity, ease: "easeOut" }} className="absolute w-12 h-12 border-2 border-fuchsia-500/60 rounded-full" />
                          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.6)]" />
                       </div>
                     )}
                     {idx === 2 && (
                       <div className="relative w-32 h-32 flex items-center justify-center">
                          <motion.div animate={{ rotate: 360, scale: [1, 1.1, 1] }} transition={{ rotate: { duration: 15, repeat: Infinity, ease: "linear" }, scale: { duration: 5, repeat: Infinity, ease: "easeInOut" } }} className="absolute w-24 h-24 bg-gradient-to-br from-rose-500/20 to-orange-500/20 rounded-full blur-xl" />
                          <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                            <Sparkles className="w-16 h-16 text-orange-300 drop-shadow-[0_0_15px_rgba(251,146,60,0.8)]" />
                          </motion.div>
                       </div>
                     )}
                     {idx === 3 && (
                       <div className="relative w-32 h-32 flex items-end justify-center gap-2 pb-6">
                          <motion.div animate={{ height: ["30%", "60%", "30%"] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="w-4 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg shadow-[0_0_15px_rgba(52,211,153,0.4)]" />
                          <motion.div animate={{ height: ["50%", "90%", "50%"] }} transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: "easeInOut" }} className="w-4 bg-gradient-to-t from-teal-600 to-teal-400 rounded-t-lg shadow-[0_0_15px_rgba(45,212,191,0.4)]" />
                          <motion.div animate={{ height: ["70%", "100%", "70%"] }} transition={{ duration: 3, delay: 1, repeat: Infinity, ease: "easeInOut" }} className="w-4 bg-gradient-to-t from-emerald-500 to-cyan-400 rounded-t-lg shadow-[0_0_15px_rgba(34,211,238,0.4)]" />
                       </div>
                     )}
                  </div>

                  <div className="p-8 flex-1 flex flex-col z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <motion.div 
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${client.color} flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition-all duration-300 shrink-0`}
                      >
                        {client.icon}
                      </motion.div>
                      <span className="text-4xl font-black text-white/5 tracking-tighter select-none ml-auto">
                        {client.number}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
                      {client.name}
                    </h3>
                    <p className="text-slate-400 font-light leading-relaxed text-sm md:text-base">
                      {client.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & CONTACT SECTION */}
      <section className="py-24 sm:py-32 relative z-10 flex justify-center items-center overflow-hidden min-h-[90vh] bg-[#0b0f19]">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-80 mix-blend-screen">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] mix-blend-overlay z-20" />
          <motion.div animate={{ x: ["0%", "20%", "0%"], y: ["0%", "15%", "0%"], scale: [1, 1.1, 1] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/30 blur-[130px] rounded-[100%]" />
          <motion.div animate={{ x: ["0%", "-20%", "0%"], y: ["0%", "-10%", "0%"], scale: [1, 1.3, 1] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[0%] right-[-10%] w-[60%] h-[60%] bg-rose-500/20 blur-[140px] rounded-[100%]" />
          <motion.div animate={{ x: ["-15%", "15%", "-15%"], y: ["-15%", "15%", "-15%"] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[20%] left-[20%] w-[45%] h-[45%] bg-indigo-600/20 blur-[120px] rounded-[100%]" />
        </div>

        <div className="container mx-auto px-6 max-w-[1100px] relative z-30">
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8 }} 
            className="flex flex-col md:flex-row rounded-[2rem] bg-slate-900/30 backdrop-blur-2xl border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-indigo-400 to-rose-400 opacity-60 z-20" />

            <div className="w-full md:w-5/12 bg-white/[0.02] p-10 lg:p-14 border-r border-white/5 relative overflow-hidden flex flex-col justify-between">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-xs font-semibold tracking-wider text-blue-300 uppercase">Vision</span>
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-semibold tracking-tighter text-white mb-6">
                  TRI is not just a service provider.
                </h2>
                <p className="text-slate-300 font-light leading-relaxed mb-10 text-sm lg:text-base">
                  It is a future-focused brand built to help businesses grow through structured systems, research-driven strategies, and intelligent execution.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-3 items-center">
                    <Check className="w-5 h-5 text-indigo-400" />
                    <span className="text-white font-medium">Technology.</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <Check className="w-5 h-5 text-blue-400" />
                    <span className="text-white font-medium">Research.</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <Check className="w-5 h-5 text-rose-400" />
                    <span className="text-white font-medium">Intelligence.</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-br from-indigo-500/30 to-blue-600/30 blur-[80px] rounded-full pointer-events-none" />
            </div>

            <div className="w-full md:w-7/12 p-8 lg:p-14 relative z-10 bg-[#080d1a]/50">
              <div className="mb-8">
                <h3 className="text-2xl font-medium text-white mb-2">Ready to scale?</h3>
                <p className="text-slate-400 text-sm font-light">Share your contact information and our principal team will reach out directly.</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-6 mt-6">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-900/50 border border-slate-700/60 focus:border-indigo-400 outline-none rounded-xl px-5 py-4 text-white placeholder-slate-500 transition-all focus:bg-slate-800/80 focus:shadow-[0_0_20px_rgba(99,102,241,0.15)] text-sm md:text-base backdrop-blur-sm" 
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 ml-1">Corporate Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      required 
                      placeholder="hello@company.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-900/50 border border-slate-700/60 focus:border-indigo-400 outline-none rounded-xl px-5 pl-12 py-4 text-white placeholder-slate-500 transition-all focus:bg-slate-800/80 focus:shadow-[0_0_20px_rgba(99,102,241,0.15)] text-sm md:text-base backdrop-blur-sm" 
                    />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 ml-1">Direct Phone</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="+1 (000) 000-0000" 
                    value={formData.phoneNo}
                    onChange={(e) => setFormData({...formData, phoneNo: e.target.value})}
                    className="w-full bg-slate-900/50 border border-slate-700/60 focus:border-indigo-400 outline-none rounded-xl px-5 py-4 text-white placeholder-slate-500 transition-all focus:bg-slate-800/80 focus:shadow-[0_0_20px_rgba(99,102,241,0.15)] text-sm md:text-base backdrop-blur-sm" 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={formState !== 'idle'} 
                  className="w-full relative overflow-hidden rounded-xl group font-semibold tracking-wide py-4 sm:py-5 mt-4 transition-all duration-300 disabled:opacity-80 z-10 text-white shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-white/10 mt-10"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-500 to-rose-500 transition-opacity duration-300 group-hover:opacity-90 opacity-100" />
                  <AnimatePresence mode="wait">
                    {formState === 'idle' && (
                      <motion.span key="idle" className="relative z-10 block drop-shadow-md uppercase text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Begin Consultation</motion.span>
                    )}
                    {formState === 'loading' && (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-center items-center gap-3 relative z-10 drop-shadow-md">
                        <Loader2 className="w-5 h-5 animate-spin" /> <span>Encrypting Details...</span>
                      </motion.div>
                    )}
                    {formState === 'success' && (
                      <motion.div key="success" initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: -10 }} transition={{ type: "spring", stiffness: 200, damping: 15 }} className="flex justify-center items-center gap-2 font-bold relative z-10 drop-shadow-md text-green-100">
                        <Send className="w-5 h-5" /> <span>Message Sent!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>

                <p className="text-center text-[11px] text-slate-500 mt-5 font-medium tracking-wide">
                  Your privacy is highly respected and fiercely protected.
                </p>
              </form>
            </div>
            
          </motion.div>
        </div>
      </section>
      
      <footer className="py-8 relative z-10 border-t border-white/5 bg-[#080d1a] flex flex-col items-center gap-3">
        <p className="text-[10px] md:text-xs font-semibold text-slate-600 uppercase tracking-widest text-center">
          © {new Date().getFullYear()} TRI Integrated Systems. All rights reserved globally.
        </p>
        <button 
          onClick={() => navigate('/login')}
          className="text-[10px] font-semibold text-slate-500 hover:text-indigo-400 uppercase tracking-widest transition-colors duration-300"
        >
          Admin Login
        </button>
      </footer>
    </div>
  );
}