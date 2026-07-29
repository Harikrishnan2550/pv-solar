'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from '@/components/ui/BrandLogo';
import { Sparkles } from 'lucide-react';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress bar counter
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 10);
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center px-4 selection:bg-none pointer-events-auto"
        >
          {/* Ambient Lighting Orbs */}
          <div className="ambient-orb ambient-orb-blue w-[500px] h-[500px] -top-20 -left-20 opacity-30" />
          <div className="ambient-orb ambient-orb-cyan w-[500px] h-[500px] -bottom-20 -right-20 opacity-30" />

          <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center space-y-8">
            {/* Animated Glowing Ring Logo Container */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative p-6 rounded-3xl bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 border border-slate-800/80 shadow-[0_20px_50px_rgba(2,132,199,0.3)] backdrop-blur-2xl"
            >
              {/* Spinning Pulsing Halo Ring */}
              <div className="absolute inset-0 -m-1.5 rounded-3xl border border-sky-400/40 animate-pulse pointer-events-none" />
              <BrandLogo size="md" />
            </motion.div>

            {/* Subtitle Badge */}
            <div className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-1.5 rounded-full border border-sky-800/80 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-sky-400 animate-spin" />
              <span>Initializing Solar Engine</span>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 px-1">
                <span>Tier-1 System Readiness</span>
                <span className="text-sky-400">{Math.min(100, progress)}%</span>
              </div>

              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <motion.div
                  className="h-full bg-gradient-electric-arc rounded-full shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(100, progress)}%` }}
                  transition={{ ease: 'easeOut', duration: 0.1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
