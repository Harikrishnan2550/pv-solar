'use client';

import { companyInfo } from '@/data/siteData';
import { Sun, Zap, Battery, Cpu, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import BrandPartnersBackgroundCanvas from '@/components/ui/BrandPartnersBackgroundCanvas';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 24,
    },
  },
};

export default function BrandPartners() {
  const { panels, inverters, hybridAndBattery, microInverter } = companyInfo.brands;

  return (
    <section className="py-28 relative border-t border-slate-800/80 bg-slate-950 overflow-hidden">
      {/* Background Solar Particle Tech Canvas */}
      <BrandPartnersBackgroundCanvas />

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -right-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] -bottom-32 -left-32 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Tier-1 Hardware Partners</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white mt-5 tracking-tight leading-tight">
            Authorized Brands & Technology <span className="text-gradient-arc">We Deploy.</span>
          </h2>

          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            We partner exclusively with world-class solar panel, inverter, and lithium storage manufacturers to guarantee maximum performance and 25-year reliability.
          </p>
        </motion.div>

        {/* Brands Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          
          {/* 1. Solar Panels */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-8 rounded-3xl border border-slate-800/90 hover:border-sky-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(2,132,199,0.22)] transition-all duration-300 group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

            <div className="flex items-center gap-3.5 mb-6 border-b border-slate-800/80 pb-5">
              <div className="p-3 bg-sky-950/70 text-sky-400 rounded-2xl border border-sky-800/80 group-hover:bg-sky-900/80 group-hover:border-sky-400/80 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300">
                <Sun className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-xl group-hover:text-sky-300 transition-colors">Solar Panels & Modules</h3>
                <p className="text-xs text-slate-400 font-medium">High-Efficiency Mono PERC & Bifacial Tech</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {panels.map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="bg-slate-900/90 hover:bg-sky-950/90 hover:text-sky-300 text-slate-200 text-xs font-bold px-4.5 py-2.5 rounded-xl border border-slate-800/90 hover:border-sky-400/80 transition-all duration-200 shadow-xs hover:scale-105 cursor-pointer"
                >
                  {brand}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 2. Solar Inverters */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-8 rounded-3xl border border-slate-800/90 hover:border-sky-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(2,132,199,0.22)] transition-all duration-300 group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

            <div className="flex items-center gap-3.5 mb-6 border-b border-slate-800/80 pb-5">
              <div className="p-3 bg-sky-950/70 text-sky-400 rounded-2xl border border-sky-800/80 group-hover:bg-sky-900/80 group-hover:border-sky-400/80 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300">
                <Zap className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-xl group-hover:text-sky-300 transition-colors">Grid-Tied Solar Inverters</h3>
                <p className="text-xs text-slate-400 font-medium">Multi-MPPT High Efficiency Conversion</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {inverters.map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="bg-slate-900/90 hover:bg-sky-950/90 hover:text-sky-300 text-slate-200 text-xs font-bold px-4.5 py-2.5 rounded-xl border border-slate-800/90 hover:border-sky-400/80 transition-all duration-200 shadow-xs hover:scale-105 cursor-pointer"
                >
                  {brand}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 3. Hybrid Inverters & Battery */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-8 rounded-3xl border border-slate-800/90 hover:border-emerald-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(16,185,129,0.22)] transition-all duration-300 group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/0 to-transparent group-hover:via-emerald-400 transition-all duration-500" />

            <div className="flex items-center gap-3.5 mb-6 border-b border-slate-800/80 pb-5">
              <div className="p-3 bg-emerald-950/70 text-emerald-400 rounded-2xl border border-emerald-800/80 group-hover:bg-emerald-900/80 group-hover:border-emerald-400/80 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all duration-300">
                <Battery className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-xl group-hover:text-emerald-300 transition-colors">Hybrid & Lithium LiFePO4 Storage</h3>
                <p className="text-xs text-slate-400 font-medium">Uninterrupted Backup & Peak Load Shaving</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {hybridAndBattery.map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-300 text-xs font-extrabold px-4.5 py-2.5 rounded-xl border border-emerald-800/80 hover:border-emerald-400 transition-all duration-200 shadow-xs hover:scale-105 cursor-pointer"
                >
                  {brand}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 4. Micro Inverters */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-8 rounded-3xl border border-slate-800/90 hover:border-sky-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(2,132,199,0.22)] transition-all duration-300 group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

            <div className="flex items-center gap-3.5 mb-6 border-b border-slate-800/80 pb-5">
              <div className="p-3 bg-sky-950/70 text-sky-400 rounded-2xl border border-sky-800/80 group-hover:bg-sky-900/80 group-hover:border-sky-400/80 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300">
                <Cpu className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-xl group-hover:text-sky-300 transition-colors">Micro Inverters</h3>
                <p className="text-xs text-slate-400 font-medium">Panel-Level Rapid Power Optimization</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {microInverter.map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="bg-gradient-electric-arc text-white text-xs font-black px-5 py-2.5 rounded-xl shadow-md btn-shimmer hover:scale-105 cursor-pointer border border-sky-300/40"
                >
                  {brand}
                </span>
              ))}
            </div>
          </motion.div>

        </motion.div>

        {/* Verification Footer Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center flex justify-center items-center gap-2.5 text-xs font-bold text-slate-400 bg-slate-900/60 w-fit mx-auto px-6 py-3 rounded-2xl border border-slate-800/80 backdrop-blur-md"
        >
          <ShieldCheck className="h-4.5 w-4.5 text-sky-400 shrink-0" />
          <span>All hardware deployed with official manufacturer warranties & registered serial numbers.</span>
        </motion.div>

      </div>
    </section>
  );
}