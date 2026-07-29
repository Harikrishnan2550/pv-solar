'use client';

import Link from 'next/link';
import { MapPin, Zap, ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import GalleryBackgroundCanvas from '@/components/home/GalleryBackgroundCanvas';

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

export default function HomeGalleryPreview() {
  const projects = [
    {
      id: "1",
      title: "5kW Rooftop Villa On-Grid Installation",
      category: "On-grid",
      imageUrl: "/images/hero_solar.png",
      location: "Punthalathazham",
      capacity: "5 kW",
      description: "Installed high-efficiency all-black Mono PERC solar panels with bi-directional net metering for zero electricity bill."
    },
    {
      id: "2",
      title: "10kW Hybrid Solar & Lithium Storage Reserve",
      category: "Hybrid",
      imageUrl: "/images/hybrid_battery.png",
      location: "Kottarakkara",
      capacity: "10 kW",
      description: "Smart hybrid installation with wall-mounted Deye inverter and LiFePO4 lithium battery backup for uninterruptible power."
    },
    {
      id: "3",
      title: "15kW Commercial Roof Solar Plant",
      category: "On-grid",
      imageUrl: "/images/commercial_solar.png",
      location: "Power View",
      capacity: "15 kW",
      description: "Elevated rooftop structure on commercial building generating 65+ units of clean solar electricity per day."
    }
  ];

  return (
    <section className="py-28 bg-transparent text-white relative overflow-hidden">

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -left-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] -bottom-32 -right-32 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>Proven Track Record</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white mt-5 tracking-tight leading-tight">
              Recent Solar <span className="text-gradient-arc">Installations.</span>
            </h2>

            <p className="text-slate-400 text-base sm:text-lg font-medium mt-3 leading-relaxed">
              Browse residential rooftop & commercial solar power plants engineered across Kerala.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2.5 text-xs font-black uppercase tracking-wider text-sky-400 hover:text-white transition-all shrink-0 bg-slate-900/90 hover:bg-slate-800 px-6 py-4 rounded-2xl border border-slate-800/90 hover:border-sky-400/60 shadow-lg backdrop-blur-xl group"
          >
            <span>View Full Portfolio Gallery</span>
            <ArrowRight className="h-4 w-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* 3 Projects Preview Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 rounded-3xl overflow-hidden border border-slate-800/90 hover:border-sky-400/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(2,132,199,0.25)] transition-all duration-300 group flex flex-col justify-between"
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
                  <h3 className="font-black text-white text-xl mb-3 leading-snug group-hover:text-sky-300 transition-colors duration-200">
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
        </motion.div>

      </div>
    </section>
  );
}
