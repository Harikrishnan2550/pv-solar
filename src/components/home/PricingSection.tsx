'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Calculator, Sparkles, TrendingDown, Leaf, Award, ArrowRight, ShieldCheck, Zap, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import { companyInfo } from '@/data/siteData';
import PricingBackgroundCanvas from '@/components/home/PricingBackgroundCanvas';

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

export default function PricingSection() {
  const packages = companyInfo.pricingPackages || [];
  const [monthlyBill, setMonthlyBill] = useState<number>(5500);

  // Sizing and ROI math
  const estimatedKw = Math.max(2, Math.round(monthlyBill / 1100));
  const newBillAfterSolar = Math.round(monthlyBill * 0.15); // 85% cut
  const monthlySavings = monthlyBill - newBillAfterSolar;
  const annualSavings = monthlySavings * 12;
  const co2OffsetTons = (estimatedKw * 1.3).toFixed(1);
  const estimatedPaybackYears = (3.2).toFixed(1);

  return (
    <section className="py-28 bg-transparent text-white relative overflow-hidden">

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] top-1/4 left-1/2 -translate-x-1/2 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[550px] h-[550px] bottom-10 right-10 opacity-30" />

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
            <span>System Packages & ROI Sizing</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white mt-5 tracking-tight leading-tight">
            Tailored Solar Energy <span className="text-gradient-arc">Systems.</span>
          </h2>

          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Calculate your exact bill reduction, financial return, and carbon offset using our interactive calculator below.
          </p>
        </motion.div>

        {/* Ultra Premium Interactive Solar Sizing & ROI Calculator Widget */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-7 md:p-10 rounded-3xl border border-slate-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.6)] mb-24 relative backdrop-blur-2xl group hover:border-sky-500/40 transition-all duration-500"
        >
          {/* Animated Top Border Gradient Shimmer */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent group-hover:via-sky-400 group-hover:shadow-[0_0_15px_#38bdf8] transition-all duration-500 rounded-t-3xl" />

          {/* Calculator Title Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-sky-950/80 text-sky-400 rounded-2xl border border-sky-800/80 shadow-[0_0_15px_rgba(56,189,248,0.25)]">
                <Calculator className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-xl">Interactive KSEB Solar ROI Calculator</h3>
                <p className="text-xs text-slate-400 font-medium">Slide to set your current monthly electricity bill.</p>
              </div>
            </div>

            <div className="bg-sky-950/90 px-4 py-2 rounded-2xl border border-sky-800/80 flex items-center gap-2 shadow-xs">
              <Sparkles className="h-4 w-4 text-sky-400" />
              <span className="text-xs font-black text-sky-300">85% Guaranteed Bill Savings</span>
            </div>
          </div>

          <div className="space-y-8">
            {/* Interactive Bill Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-slate-300">Current Monthly KSEB Electricity Bill:</span>
                <span className="text-3xl font-black text-sky-400 tracking-tight">₹{monthlyBill.toLocaleString('en-IN')} <span className="text-sm text-slate-400 font-normal">/ mo</span></span>
              </div>
              
              <input
                type="range"
                min={1500}
                max={30000}
                step={500}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400 shadow-inner"
              />
              
              <div className="flex justify-between text-xs text-slate-400 font-semibold mt-2">
                <span>₹1,500</span>
                <span>₹15,000</span>
                <span>₹30,000+</span>
              </div>
            </div>

            {/* Bill Comparison Bars */}
            <div className="bg-slate-950/70 p-6 rounded-2xl border border-slate-800/80 space-y-5">
              <div className="flex items-center justify-between text-xs font-extrabold tracking-wider uppercase text-slate-400">
                <span>Monthly Bill Impact</span>
                <span className="text-sky-400 text-sm font-black">Savings: ₹{monthlySavings.toLocaleString('en-IN')} / month</span>
              </div>

              {/* Before Solar Bar */}
              <div>
                <div className="flex justify-between text-xs text-slate-300 font-medium mb-1.5">
                  <span>Without Solar (Current KSEB Bill)</span>
                  <span className="text-red-400 font-extrabold">₹{monthlyBill.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full h-4 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                  <motion.div
                    className="h-full bg-gradient-to-r from-red-500 to-rose-600 rounded-full shadow-xs"
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>

              {/* After Solar Bar */}
              <div>
                <div className="flex justify-between text-xs text-slate-300 font-medium mb-1.5">
                  <span>With PV Ongrid Solar System</span>
                  <span className="text-sky-400 font-extrabold">₹{newBillAfterSolar.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full h-4 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                  <motion.div
                    className="h-full bg-gradient-electric-arc rounded-full shadow-[0_0_12px_rgba(56,189,248,0.5)]"
                    animate={{ width: '15%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            </div>

            {/* 4 Financial Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800/80 text-center hover:border-sky-500/50 transition-colors">
                <span className="text-xs text-slate-400 font-semibold block">Recommended Capacity</span>
                <span className="text-2xl font-black text-white mt-1 block">{estimatedKw} kW</span>
                <span className="text-[11px] text-sky-400 font-medium block mt-1">~{estimatedKw * 90} sq ft roof space</span>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800/80 text-center hover:border-sky-500/50 transition-colors">
                <span className="text-xs text-slate-400 font-semibold block">Annual Cash Savings</span>
                <span className="text-2xl font-black text-sky-400 mt-1 block">₹{annualSavings.toLocaleString('en-IN')}</span>
                <span className="text-[11px] text-slate-400 font-medium block mt-1">₹{(annualSavings * 25 / 100000).toFixed(1)} Lakhs in 25 yrs</span>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800/80 text-center hover:border-sky-500/50 transition-colors">
                <span className="text-xs text-slate-400 font-semibold block">Estimated Payback</span>
                <span className="text-2xl font-black text-white mt-1 block">{estimatedPaybackYears} Yrs</span>
                <span className="text-[11px] text-slate-400 font-medium block mt-1">Free electricity after</span>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800/80 text-center hover:border-emerald-500/50 transition-colors">
                <span className="text-xs text-slate-400 font-semibold block">Annual CO2 Offset</span>
                <span className="text-2xl font-black text-emerald-400 mt-1 block">{co2OffsetTons} Tons</span>
                <span className="text-[11px] text-emerald-400/90 font-medium block mt-1">Equal to planting ~65 trees</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Standard Packages Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-8 rounded-3xl bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 backdrop-blur-2xl border relative flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                pkg.recommended
                  ? 'border-sky-400 shadow-[0_20px_50px_rgba(2,132,199,0.3)] z-10'
                  : 'border-slate-800/90 shadow-md hover:border-sky-500/50'
              }`}
            >
              {/* Top Shimmer Gradient */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

              {pkg.recommended && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-electric-arc text-white text-[11px] font-black uppercase tracking-wider px-5 py-1.5 rounded-b-2xl shadow-md border-x border-b border-sky-300/40">
                  Most Popular Choice
                </span>
              )}

              <div className={pkg.recommended ? 'pt-4' : ''}>
                <h3 className="text-2xl font-black text-white mb-1.5">{pkg.title}</h3>
                <p className="text-xs text-slate-400 font-medium mb-5">{pkg.idealFor}</p>
                
                <div className="bg-slate-950/70 p-4.5 rounded-2xl text-center mb-7 border border-slate-800/80">
                  <span className="text-xs text-slate-400 font-semibold block">Est. Monthly Savings</span>
                  <span className="text-2xl font-black text-sky-400 mt-0.5 block">{pkg.estSavings}</span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                      <div className="p-1 bg-sky-950/80 rounded-full text-sky-400 border border-sky-800/80 shrink-0">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className={`w-full py-4 text-center rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 ${
                  pkg.recommended
                    ? 'bg-gradient-electric-arc text-white shadow-[0_10px_25px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.02]'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:border-sky-500/50'
                }`}
              >
                <PhoneCall className="h-4 w-4 shrink-0" />
                <span>Request Site Inspection</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}