'use client';

import Link from 'next/link';
import { Sun, BatteryCharging, Zap, Cpu, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { companyInfo } from '@/data/siteData';
import ServicesBackgroundCanvas from '@/components/home/ServicesBackgroundCanvas';

const iconMap: Record<string, React.ReactNode> = {
  ongrid: <Sun className="h-7 w-7 text-sky-400 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
  offgrid: <BatteryCharging className="h-7 w-7 text-sky-400 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />,
  hybrid: <Zap className="h-7 w-7 text-sky-400 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
  'micro-inverter': <Cpu className="h-7 w-7 text-sky-400 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />,
};

const tagMap: Record<string, string> = {
  ongrid: 'KSEB Net Metered',
  offgrid: '100% Outage Backup',
  hybrid: 'Grid + Lithium Storage',
  'micro-inverter': 'Module-Level MPPT',
};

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

export default function ServicesSection() {
  return (
    <section className="py-28 relative bg-transparent overflow-hidden">

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[600px] h-[600px] -top-40 -left-40 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[600px] h-[600px] -bottom-40 -right-40 opacity-40" />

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
            <span>Core Solar Engineering</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white mt-5 tracking-tight leading-tight">
            Tailored Solar Energy <span className="text-gradient-arc">Systems.</span>
          </h2>
          
          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Engineered with Tier-1 certified components for optimal energy generation across residential and commercial sectors.
          </p>
        </motion.div>

        {/* 4 Animated Services Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7"
        >
          {companyInfo.services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.015 }}
              className="relative p-7 sm:p-8 rounded-3xl bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 backdrop-blur-2xl border border-slate-800/90 hover:border-sky-400/60 hover:shadow-[0_25px_60px_rgba(2,132,199,0.22)] transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              {/* Animated Top Border Shimmer Gradient */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 group-hover:shadow-[0_0_15px_#38bdf8] transition-all duration-500" />

              <div>
                {/* Top Badge Tag & Icon Row */}
                <div className="flex items-center justify-between mb-6">
                  {/* Glowing Icon Container */}
                  <div className="relative p-3.5 bg-sky-950/70 rounded-2xl border border-sky-800/80 group-hover:border-sky-400/80 group-hover:bg-sky-900/80 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300">
                    {iconMap[service.id] || <Sun className="h-7 w-7 text-sky-400" />}
                  </div>

                  <span className="text-[10px] font-extrabold tracking-wider uppercase text-sky-300 bg-sky-950/90 px-3 py-1 rounded-full border border-sky-800/80 shadow-xs">
                    {tagMap[service.id] || 'Tier-1 Certified'}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-sky-300 transition-colors duration-200">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                  {service.shortDesc}
                </p>

                {/* Key Benefits */}
                <div className="space-y-2.5 mb-7 border-t border-slate-800/80 pt-4">
                  {service.benefits.slice(0, 2).map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-300 font-medium">
                      <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link CTA */}
              <Link
                href="/services"
                className="inline-flex items-center justify-between w-full pt-4 border-t border-slate-800/80 text-xs font-extrabold uppercase tracking-wider text-sky-400 group-hover:text-sky-300 transition-colors"
              >
                <span>System Architecture</span>
                <div className="p-1.5 rounded-full bg-sky-950/80 border border-sky-800/60 group-hover:border-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all group-hover:translate-x-1">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-extrabold px-8 py-4 rounded-2xl border border-slate-800 hover:border-sky-400/60 backdrop-blur-xl shadow-lg hover:shadow-[0_10px_30px_rgba(2,132,199,0.2)] transition-all text-sm group"
          >
            <ShieldCheck className="h-5 w-5 text-sky-400 shrink-0" />
            <span>Explore Comprehensive System Technical Specifications</span>
            <ArrowUpRight className="h-4 w-4 text-sky-400 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}