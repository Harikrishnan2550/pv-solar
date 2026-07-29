'use client';

import Link from 'next/link';
import { PhoneCall, ArrowRight, Zap, ShieldCheck, Award, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import SolarHeroCanvas from '@/components/home/SolarHeroCanvas';
import SolarWorkingEngineCanvas from '@/components/home/SolarWorkingEngineCanvas';

export default function HeroSection() {
  return (
    <section className="relative bg-transparent text-white pt-36 pb-20 sm:pt-28 lg:pt-28 lg:pb-28 min-h-[88vh] flex items-center">
      {/* Realistic Working Solar Energy Animation Engine (Unclipped Full Section Canvas) */}
      <SolarWorkingEngineCanvas />

      {/* Ambient Solar Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[550px] h-[550px] -top-32 -left-32" />
      <div className="ambient-orb ambient-orb-cyan w-[550px] h-[550px] top-1/3 -right-32" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Text Content & CTAs & Badges */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-left space-y-8"
          >
            {/* Ultra Bold Universal Solar Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.08]">
              Powering Homes with <span className="text-gradient-arc">Advanced Solar.</span>
            </h1>

            {/* Action CTAs (Hidden on mobile per user request to showcase background animation) */}
            <div className="hidden sm:flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-electric-arc text-white font-extrabold px-8 py-4 rounded-2xl shadow-[0_10px_30px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.03] transition-all text-base"
              >
                <PhoneCall className="h-5 w-5" />
                <span>Request Site Inspection</span>
              </Link>
              
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-slate-100 font-bold px-7 py-4 rounded-2xl border border-slate-800 backdrop-blur-md transition-all text-base hover:border-sky-500/50"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 text-sky-400" />
              </Link>
            </div>

            {/* 2 Glass Badges (Desktop Only: Displays inside Left Column) */}
            <div className="hidden lg:grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
              <div className="glass-panel-ultra p-4 rounded-2xl flex items-center gap-3.5 text-left shadow-md">
                <div className="p-2.5 bg-sky-950/80 text-sky-400 border border-sky-800/50 rounded-xl shrink-0">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-lg font-black text-white leading-tight">550+ kW</p>
                  <p className="text-xs text-slate-400 font-semibold">Installed Capacity</p>
                </div>
              </div>

              <div className="glass-panel-ultra p-4 rounded-2xl flex items-center gap-3.5 text-left shadow-md">
                <div className="p-2.5 bg-sky-950/80 text-sky-400 border border-sky-800/50 rounded-xl shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-lg font-black text-white leading-tight">25 Years</p>
                  <p className="text-xs text-slate-400 font-semibold">Panel Warranty</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Reserved Animation Space */}
          <div className="lg:col-span-6 relative w-full min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] pointer-events-none" />

        </div>

        {/* MOBILE ONLY: 2 Badges positioned at the bottom of the section below the animation */}
        <div className="lg:hidden grid grid-cols-2 gap-3.5 pt-6 mt-4 border-t border-slate-800/80">
          <div className="glass-panel-ultra p-3.5 rounded-2xl flex items-center gap-3 text-left shadow-md">
            <div className="p-2 bg-sky-950/80 text-sky-400 border border-sky-800/50 rounded-xl shrink-0">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-black text-white leading-tight">550+ kW</p>
              <p className="text-[11px] text-slate-400 font-semibold">Installed Capacity</p>
            </div>
          </div>

          <div className="glass-panel-ultra p-3.5 rounded-2xl flex items-center gap-3 text-left shadow-md">
            <div className="p-2 bg-sky-950/80 text-sky-400 border border-sky-800/50 rounded-xl shrink-0">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-black text-white leading-tight">25 Years</p>
              <p className="text-[11px] text-slate-400 font-semibold">Panel Warranty</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}