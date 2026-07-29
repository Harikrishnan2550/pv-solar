'use client';

import { useState } from 'react';
import { MapPin, Zap, X, Filter, Sparkles, ExternalLink, ShieldCheck, CheckCircle2, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { companyInfo, GalleryItem } from '@/data/siteData';
import GalleryBackgroundCanvas from '@/components/home/GalleryBackgroundCanvas';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'On-grid', 'Off-grid', 'Hybrid', 'Micro Inverter'];

  const filteredProjects = selectedCategory === 'All'
    ? companyInfo.mockGallery
    : companyInfo.mockGallery.filter((project) => project.category === selectedCategory);

  return (
    <div className="pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-slate-950 text-white min-h-screen relative overflow-hidden">
      {/* Background Solar Gallery Canvas */}
      <GalleryBackgroundCanvas />

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -left-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] bottom-10 right-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 pt-4"
        >
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Portfolio Showcase</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-5 tracking-tight leading-tight">
            Completed Solar <span className="text-gradient-arc">Projects Gallery.</span>
          </h1>

          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Explore our recent residential rooftop & commercial solar power plants engineered across Kerala.
          </p>
        </motion.div>

        {/* Category Filter Buttons with Liquid Sliding Spring Pill Indicator */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16 p-2 bg-slate-900/80 rounded-2xl border border-slate-800/80 backdrop-blur-xl w-fit mx-auto shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest px-3 hidden sm:inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-sky-400" /> Filter:
          </span>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-colors cursor-pointer select-none ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-gradient-electric-arc rounded-xl shadow-[0_0_25px_rgba(2,132,199,0.5)] border border-sky-300/40 z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Filtered Grid with Fluid Layout Animations */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.88, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 25 }}
                transition={{
                  layout: { type: 'spring', stiffness: 350, damping: 28 },
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.3 }
                }}
                key={project.id}
                onClick={() => setActiveModalItem(project)}
                className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 rounded-3xl overflow-hidden border border-slate-800/90 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(2,132,199,0.25)] hover:border-sky-400/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                {/* Animated Top Border Gradient Shimmer */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500 z-20" />

                <div className="relative h-64 w-full overflow-hidden bg-slate-900">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  <span className="absolute top-4 right-4 bg-slate-950/90 backdrop-blur-md text-sky-300 text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-sky-800/80 shadow-md">
                    {project.category}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-1.5 bg-sky-950/90 px-3 py-1.5 rounded-xl border border-sky-800/80 backdrop-blur-md">
                      <ExternalLink className="h-3.5 w-3.5 text-sky-400" />
                      <span>View Engineering Specs</span>
                    </span>
                  </div>
                </div>

                <div className="p-7 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-black text-white text-xl mb-2.5 leading-snug group-hover:text-sky-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed mb-6 font-normal">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-5 border-t border-slate-800/80">
                    <span className="flex items-center gap-1.5 font-semibold text-slate-300">
                      <MapPin className="h-4 w-4 text-sky-400 shrink-0" />
                      {project.location}
                    </span>
                    
                    <span className="flex items-center gap-1.5 font-black text-sky-300 bg-sky-950/90 px-3 py-1.5 rounded-xl border border-sky-800/80 shadow-xs">
                      <Zap className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                      {project.capacity}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 2-Column Modal: Image Left, Text Right */}
        <AnimatePresence>
          {activeModalItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalItem(null)}
              className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-2xl px-3 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-16 overflow-y-auto no-scrollbar touch-pan-y flex items-start justify-center"
            >
              {/* Floating Top-Right Screen Close Button */}
              <button
                onClick={() => setActiveModalItem(null)}
                className="fixed top-5 right-5 sm:top-8 sm:right-8 z-[110] bg-slate-900/95 hover:bg-sky-600 text-white p-3 rounded-full border border-sky-400/60 shadow-[0_0_25px_rgba(2,132,199,0.5)] transition-all hover:scale-110 flex items-center gap-2 group cursor-pointer"
                title="Close Modal"
              >
                <X className="h-5 w-5 text-sky-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-black uppercase tracking-wider pr-1 hidden sm:inline">Close</span>
              </button>

              <motion.div
                initial={{ scale: 0.94, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-radial from-slate-900/98 via-slate-950/98 to-slate-950 text-white rounded-3xl max-w-5xl w-full flex flex-col lg:flex-row overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] relative border border-slate-800/90 my-auto shrink-0"
              >
                {/* LEFT SIDE: Image */}
                <div className="lg:w-1/2 h-48 sm:h-64 lg:h-auto relative bg-slate-950 shrink-0 overflow-hidden group">
                  <img
                    src={activeModalItem.imageUrl}
                    alt={activeModalItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-75" />
                  
                  {/* Capacity Pill Top Left */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-slate-950/90 backdrop-blur-md text-sky-300 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-sky-800/80 shadow-md">
                    <Zap className="h-3.5 w-3.5 text-sky-400" />
                    <span>{activeModalItem.capacity}</span>
                  </span>

                  {/* Category Pill Bottom Left */}
                  <span className="absolute bottom-4 left-4 bg-gradient-electric-arc text-white text-xs font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md border border-sky-300/40">
                    {activeModalItem.category}
                  </span>
                </div>

                {/* RIGHT SIDE: Text & Engineering Details */}
                <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-slate-950/60 relative">
                  
                  {/* Header Row: Title & Close Button */}
                  <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/80 mb-2">
                        <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                        <span>KSEB Certified Project</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                        {activeModalItem.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => setActiveModalItem(null)}
                      className="bg-slate-900 hover:bg-sky-600 text-slate-300 hover:text-white p-2.5 rounded-full border border-slate-800 transition-all shrink-0 cursor-pointer shadow-md"
                      title="Close Modal"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                    {activeModalItem.description}
                  </p>
                  
                  {/* Detailed Engineering Spec Matrix */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                      <span>Engineering Specifications</span>
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-0.5">Module Spec</span>
                        <span className="text-xs font-extrabold text-sky-300">Tier-1 Mono PERC 545W</span>
                      </div>
                      <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-0.5">Inverter Tech</span>
                        <span className="text-xs font-extrabold text-sky-300">High-Efficiency MPPT</span>
                      </div>
                      <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-0.5">KSEB Net Meter</span>
                        <span className="text-xs font-extrabold text-emerald-400">Commissioned & Approved</span>
                      </div>
                      <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-0.5">Est. Generation</span>
                        <span className="text-xs font-extrabold text-sky-300">~{parseInt(activeModalItem.capacity) * 1400} Units/Yr</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer CTAs & Location */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
                    <span className="flex items-center gap-2 bg-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-300">
                      <MapPin className="h-4 w-4 text-sky-400 shrink-0" />
                      <span>{activeModalItem.location}</span>
                    </span>

                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-electric-arc text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-[0_10px_25px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.02] transition-all border border-sky-300/40"
                    >
                      <PhoneCall className="h-4 w-4" />
                      <span>Get Similar Quote</span>
                    </Link>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}