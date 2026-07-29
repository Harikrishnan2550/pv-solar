'use client';

import Link from 'next/link';
import { Sun, BatteryCharging, Zap, Cpu, CheckCircle2, ArrowRight, Sparkles, Check, X, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { companyInfo } from '@/data/siteData';
import ServicesBackgroundCanvas from '@/components/home/ServicesBackgroundCanvas';

const serviceIcons: Record<string, React.ReactNode> = {
  ongrid: <Sun className="h-7 w-7 text-sky-400" />,
  offgrid: <BatteryCharging className="h-7 w-7 text-sky-400" />,
  hybrid: <Zap className="h-7 w-7 text-sky-400" />,
  'micro-inverter': <Cpu className="h-7 w-7 text-sky-400" />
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

export default function ServicesPage() {
  const comparisonMatrix = [
    {
      feature: "Net Metering KSEB Export",
      ongrid: true,
      offgrid: false,
      hybrid: true,
      micro: true
    },
    {
      feature: "Monsoon Grid Blackout Backup",
      ongrid: false,
      offgrid: true,
      hybrid: true,
      micro: false
    },
    {
      feature: "LiFePO4 Lithium Battery Integration",
      ongrid: false,
      offgrid: true,
      hybrid: true,
      micro: false
    },
    {
      feature: "Panel-Level Shade Optimization (MPPT)",
      ongrid: false,
      offgrid: false,
      hybrid: false,
      micro: true
    },
    {
      feature: "Fastest ROI Payback (3 - 4 Years)",
      ongrid: true,
      offgrid: false,
      hybrid: false,
      micro: false
    },
    {
      feature: "Individual Panel Live Mobile App Monitoring",
      ongrid: false,
      offgrid: false,
      hybrid: false,
      micro: true
    }
  ];

  return (
    <div className="pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-slate-950 text-white min-h-screen relative overflow-hidden">
      {/* Background Grid Particle Canvas */}
      <ServicesBackgroundCanvas />

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -left-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] bottom-10 right-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20 pt-4"
        >
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Tailored Solar Engineering</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-5 tracking-tight leading-tight">
            Our Core Solar <span className="text-gradient-arc">Services.</span>
          </h1>

          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Custom engineered solar system architectures tailored to your specific power demands and roof layout.
          </p>
        </motion.div>

        {/* Services List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="space-y-10 mb-28"
        >
          {companyInfo.services.map((service, idx) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-8 sm:p-10 rounded-3xl border border-slate-800/90 shadow-[0_20px_50px_rgba(0,0,0,0.5)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center backdrop-blur-2xl group hover:border-sky-500/40 transition-all duration-500 overflow-hidden"
            >
              {/* Animated Top Border Gradient Shimmer */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="p-3 bg-sky-950/80 rounded-2xl border border-sky-800/80 shadow-[0_0_15px_rgba(56,189,248,0.25)]">
                    {serviceIcons[service.id]}
                  </div>
                  <span className="text-xs font-black text-sky-300 bg-sky-950/90 px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-sky-800/80 shadow-xs">
                    Solution 0{idx + 1}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">{service.title}</h2>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">{service.fullDesc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
                  {service.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-3 text-xs sm:text-sm font-bold text-slate-200 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                      <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" />
                      <span className="leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-950/80 p-6 sm:p-7 rounded-2xl border border-slate-800/90 text-center space-y-4 shadow-inner">
                <h3 className="font-extrabold text-white text-lg">Interested in {service.title}?</h3>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">Schedule a free rooftop site inspection with our certified engineering team.</p>
                
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-electric-arc text-white font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-[0_10px_25px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.02] transition-all border border-sky-300/40"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Solar System Architecture Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-8 sm:p-12 rounded-3xl border border-slate-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl group hover:border-sky-500/40 transition-all duration-500"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent group-hover:via-sky-400 transition-all duration-500" />

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest bg-sky-950/80 px-4 py-1.5 rounded-full border border-sky-800/80 shadow-xs">
              System Comparison
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white mt-4 tracking-tight">
              Compare Solar Architectures
            </h3>
            <p className="text-slate-400 text-sm mt-2">Find the exact solar configuration that fits your power independence needs.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[650px]">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-black uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-4">Key Technical Feature</th>
                  <th className="py-4 px-4 text-center text-sky-400">On-Grid</th>
                  <th className="py-4 px-4 text-center text-sky-400">Off-Grid</th>
                  <th className="py-4 px-4 text-center text-sky-400">Hybrid</th>
                  <th className="py-4 px-4 text-center text-sky-400">Enphase Micro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-sm">
                {comparisonMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-4 px-4 font-extrabold text-white text-xs sm:text-sm">{row.feature}</td>
                    <td className="py-4 px-4 text-center">
                      {row.ongrid ? <Check className="h-5 w-5 text-emerald-400 mx-auto" /> : <X className="h-5 w-5 text-slate-600 mx-auto" />}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.offgrid ? <Check className="h-5 w-5 text-emerald-400 mx-auto" /> : <X className="h-5 w-5 text-slate-600 mx-auto" />}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.hybrid ? <Check className="h-5 w-5 text-emerald-400 mx-auto" /> : <X className="h-5 w-5 text-slate-600 mx-auto" />}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.micro ? <Check className="h-5 w-5 text-emerald-400 mx-auto" /> : <X className="h-5 w-5 text-slate-600 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  );
}