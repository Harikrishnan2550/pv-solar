'use client';

import { MapPin, CheckCircle2, ShieldCheck, Award, Sparkles, Building, PhoneCall, Zap, Sun, DollarSign, Leaf, BatteryCharging, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { companyInfo } from '@/data/siteData';
import AboutBackgroundCanvas from '@/components/home/AboutBackgroundCanvas';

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

export default function AboutPage() {
  const steps = [
    { num: '01', title: 'Free Rooftop Assessment', desc: 'Our certified engineering team inspects roof orientation, structural integrity, and shading factors.' },
    { num: '02', title: 'System Sizing & CAD Design', desc: 'Custom CAD rooftop layout design choosing between String or Enphase Micro Inverter architecture.' },
    { num: '03', title: 'KSEB Approval Handling', desc: 'We handle all KSEB paperwork, net meter application, and technical plant feasibility registration.' },
    { num: '04', title: 'Tier-1 Module Installation', desc: 'Professional mounting of Adani/Waaree panels with wind-resistant GI structure and surge arresters.' },
    { num: '05', title: 'Net Meter Commissioning', desc: 'Final KSEB inspection, bi-directional net meter installation, and smartphone monitoring activation.' }
  ];

  const stats = [
    { label: 'Proven Solar Experience', val: '8+ Years', desc: 'Established in 2018 powering homes across Kerala' },
    { label: 'Rooftop Capacity Deployed', val: '550+ kW', desc: 'Residential & commercial solar power plants' },
    { label: 'KSEB Approval Record', val: '100%', desc: 'Hassle-free net metering registration guaranteed' },
    { label: 'Electricity Bill Cut', val: '85%', desc: 'Drastic reduction in monthly utility expense' }
  ];

  const advantages = [
    {
      icon: <DollarSign className="h-6 w-6 text-sky-400" />,
      title: "Hedge Against KSEB Tariff Hikes",
      desc: "Electricity tariffs in Kerala rise 5-8% annually. A rooftop solar plant locks in zero-cost electricity for 25+ years, turning your roof into a high-yielding financial asset with 25-30% annual IRR."
    },
    {
      icon: <Sun className="h-6 w-6 text-sky-400" />,
      title: "Optimal Kerala Irradiation",
      desc: "Kerala receives an average of 5.5 kWh/m²/day of solar irradiance. Modern Bifacial and Mono PERC solar panels maximize daily unit generation even during overcast or monsoon days."
    },
    {
      icon: <BatteryCharging className="h-6 w-6 text-sky-400" />,
      title: "Uninterrupted Power Backup",
      desc: "Grid failures during Kerala monsoons won't affect your home. Our Deye & Luminous Hybrid Lithium storage systems seamlessly switch to battery power within 10 milliseconds."
    },
    {
      icon: <Leaf className="h-6 w-6 text-emerald-400" />,
      title: "Zero Carbon Footprint",
      desc: "Every 5kW rooftop solar system offsets ~6.5 tons of CO2 annually—equivalent to planting over 300 trees and preventing coal combustion in state power plants."
    }
  ];

  return (
    <div className="pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 relative min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background Solar Orbit Canvas */}
      <AboutBackgroundCanvas />

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -left-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] bottom-10 right-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 pt-4"
        >
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>About PV Ongrid Solar</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-5 tracking-tight leading-tight">
            Empowering Kerala with <span className="text-gradient-arc">Sustainable Solar Energy.</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Founded in 2018, {companyInfo.name} brings over 8 years of specialized engineering experience delivering high-efficiency, long-lasting solar power installations across Kerala.
          </p>
        </motion.div>

        {/* Milestone Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-24"
        >
          {stats.map((st, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-6 rounded-3xl border border-slate-800/90 shadow-md backdrop-blur-xl hover:border-sky-500/50 transition-all text-center relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />
              <span className="text-3xl sm:text-4xl font-black text-sky-400 tracking-tight block">{st.val}</span>
              <h4 className="text-xs sm:text-sm font-extrabold text-white mt-1 mb-1">{st.label}</h4>
              <p className="text-[11px] text-slate-400 font-medium leading-snug">{st.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed"
          >
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              8+ Years of Solar Engineering Excellence (Est. 2018)
            </h2>
            <p className="text-sm sm:text-base font-normal text-slate-300 leading-relaxed">
              Established in 2018, we specialize in end-to-end solar engineering with over 8 years of hands-on experience handling roof structure fabrication, government subsidy guidance, KSEB net metering approvals, and certified electrical commissioning.
            </p>
            <p className="text-sm sm:text-base font-normal text-slate-300 leading-relaxed">
              Whether you need grid-tied cost reduction or an off-grid energy storage solution for uninterrupted electricity during outages, we supply only Tier-1 panels and micro/string inverters.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-3.5 font-bold text-white bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-4.5 rounded-2xl border border-slate-800/80 shadow-md backdrop-blur-xl hover:border-sky-400/50 transition-all text-xs sm:text-sm">
                <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0" />
                <span>Complete KSEB Net Metering Assistance & Bi-directional Metering</span>
              </div>
              <div className="flex items-center gap-3.5 font-bold text-white bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-4.5 rounded-2xl border border-slate-800/80 shadow-md backdrop-blur-xl hover:border-sky-400/50 transition-all text-xs sm:text-sm">
                <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0" />
                <span>Enphase Micro Inverter & Deye Hybrid Storage Specialists</span>
              </div>
              <div className="flex items-center gap-3.5 font-bold text-white bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-4.5 rounded-2xl border border-slate-800/80 shadow-md backdrop-blur-xl hover:border-sky-400/50 transition-all text-xs sm:text-sm">
                <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0" />
                <span>Dedicated Local Maintenance & Engineering Team</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 text-white p-8 sm:p-10 rounded-3xl space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800/90 backdrop-blur-2xl flex flex-col justify-between group hover:border-sky-500/40 transition-all"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

            <div>
              <div className="p-3 bg-sky-950/80 text-sky-400 rounded-2xl border border-sky-800/80 w-fit mb-4">
                <Building className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-black text-white">Headquarters & Office</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">Official headquarters for solar projects in Kerala.</p>
            </div>
            
            <div className="space-y-4 text-slate-300 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                <span className="font-medium text-slate-200 leading-snug">{companyInfo.address}</span>
              </div>
              <div className="flex items-center gap-3.5">
                <ShieldCheck className="h-5 w-5 text-sky-400 shrink-0" />
                <span className="font-bold text-sky-300">KSEB Certified Solar Engineers</span>
              </div>
              <div className="flex items-center gap-3.5">
                <Award className="h-5 w-5 text-emerald-400 shrink-0" />
                <span className="font-bold text-emerald-300">25-Year Performance Panel Warranty</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800/80 text-xs text-slate-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span>Working Hours:</span>
              <span className="font-extrabold text-white">{companyInfo.workingHours}</span>
            </div>

            <Link
              href="/contact"
              className="w-full bg-gradient-electric-arc text-white font-black text-xs uppercase tracking-wider py-4 rounded-2xl text-center shadow-[0_10px_25px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-sky-300/40"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Contact Engineering Office</span>
            </Link>
          </motion.div>
        </div>

        {/* Why Solar Energy Section */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24"
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest bg-sky-950/80 px-4 py-1.5 rounded-full border border-sky-800/80 shadow-xs">
              Financial & Environmental Benefits
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight leading-tight">
              Why Invest in <span className="text-gradient-arc">Solar Energy?</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-3 font-medium leading-relaxed">
              Discover how rooftop solar power transforms household electricity bills into guaranteed long-term financial returns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((adv, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.01 }}
                className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-8 rounded-3xl border border-slate-800/90 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl group hover:border-sky-400/60 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-sky-950/80 rounded-2xl border border-sky-800/80 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                    {adv.icon}
                  </div>
                  <h3 className="font-extrabold text-white text-xl group-hover:text-sky-300 transition-colors">{adv.title}</h3>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-8 sm:p-12 rounded-3xl border border-slate-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl group hover:border-sky-500/40 transition-all duration-500"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent group-hover:via-sky-400 transition-all duration-500" />

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest bg-sky-950/80 px-4 py-1.5 rounded-full border border-sky-800/80 shadow-xs">
              Turnkey Workflow
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white mt-4 tracking-tight">
              How We Execute Your Solar Plant
            </h3>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          >
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800/90 shadow-md relative flex flex-col justify-between hover:border-sky-400/60 transition-all duration-300"
              >
                <div>
                  <span className="text-3xl font-black text-sky-400 block mb-3 tracking-tight">{step.num}</span>
                  <h4 className="font-extrabold text-white text-base mb-2.5 leading-snug">{step.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}