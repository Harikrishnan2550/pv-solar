'use client';

import { motion } from 'framer-motion';
import { FileCheck, Award, MapPin, CreditCard, Shield, Smartphone, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { companyInfo } from '@/data/siteData';
import WhyChooseUsBackgroundCanvas from '@/components/home/WhyChooseUsBackgroundCanvas';

const iconMap: Record<string, React.ReactNode> = {
  FileCheck: <FileCheck className="h-6 w-6 text-sky-400 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
  Award: <Award className="h-6 w-6 text-sky-400 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />,
  MapPin: <MapPin className="h-6 w-6 text-sky-400 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
  CreditCard: <CreditCard className="h-6 w-6 text-sky-400 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />,
  Shield: <Shield className="h-6 w-6 text-sky-400 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
  Smartphone: <Smartphone className="h-6 w-6 text-sky-400 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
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

export default function WhyChooseUs() {
  const points = companyInfo.whyChooseUs || [];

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
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Why Choose PV Ongrid Solar</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white mt-5 tracking-tight leading-tight">
            Engineering Excellence & <span className="text-gradient-arc">Total Peace of Mind.</span>
          </h2>

          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            We handle everything from customized rooftop structural engineering to seamless KSEB net metering registration.
          </p>
        </motion.div>

        {/* 6 Feature Animated Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {points.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 border border-slate-800/90 hover:border-sky-400/60 p-8 rounded-3xl backdrop-blur-2xl transition-all duration-300 group hover:shadow-[0_25px_60px_rgba(2,132,199,0.22)] flex flex-col justify-between overflow-hidden shadow-lg"
            >
              {/* Animated Top Border Shimmer Gradient */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 group-hover:shadow-[0_0_15px_#38bdf8] transition-all duration-500" />

              <div>
                {/* Header Row: Icon + Index Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 bg-sky-950/70 border border-sky-800/80 rounded-2xl group-hover:bg-sky-900/80 group-hover:border-sky-400/80 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300">
                    {iconMap[item.icon] || <Shield className="h-6 w-6 text-sky-400" />}
                  </div>

                  <span className="text-xs font-black tracking-widest text-slate-500 group-hover:text-sky-400 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-sky-300 transition-colors duration-200">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Verification Badge */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center gap-2 text-xs font-bold text-sky-400/90">
                <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" />
                <span>Verified Engineering Guarantee</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-gradient-electric-arc text-white font-black text-sm uppercase tracking-wider px-9 py-4 rounded-2xl shadow-[0_10px_30px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.03] active:scale-[0.98] transition-all group"
          >
            <span>Schedule Certified Rooftop Inspection</span>
            <ArrowRight className="h-4 w-4 text-white group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
