'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from '@/components/ui/BrandLogo';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Quick 750ms minimal splash screen exit
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center px-4 selection:bg-none pointer-events-none"
        >
          {/* Ambient Cyan Glow Aura */}
          <div className="ambient-orb ambient-orb-blue w-[420px] h-[420px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40" />

          {/* Minimal Scaled Brand Splash */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative p-6 sm:p-8 rounded-3xl bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 border border-sky-500/30 shadow-[0_0_60px_rgba(2,132,199,0.35)] backdrop-blur-xl">
              <BrandLogo size="lg" />
            </div>

            {/* Subtle Shimmer Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="w-36 h-0.5 bg-gradient-electric-arc rounded-full mt-6 shadow-[0_0_15px_rgba(56,189,248,0.8)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
