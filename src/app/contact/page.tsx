'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, CheckCircle2, Sparkles, ExternalLink, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { companyInfo } from '@/data/siteData';
import ContactBackgroundCanvas from '@/components/home/ContactBackgroundCanvas';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    systemType: 'On-Grid Solar System',
    capacitySize: '5kW Standard',
    roofArea: '',
    message: ''
  });

  const capacityOptions = ['3kW Home', '5kW Standard', '10kW Hybrid', '15kW Commercial'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 85,
      spread: 90,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-slate-950 text-white min-h-screen relative overflow-hidden">
      {/* Background Interactive Signal Canvas */}
      <ContactBackgroundCanvas />

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -left-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] -bottom-32 -right-32 opacity-40" />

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
            <span>Local Office Engineering Support</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white mt-5 tracking-tight leading-tight">
            Contact <span className="text-gradient-arc">PV Ongrid Solar.</span>
          </h1>

          <p className="text-slate-400 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Get in touch with our certified solar engineers for a free rooftop assessment, KSEB net metering registration, and custom quote.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Office Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Quick WhatsApp Connect Banner */}
            <a
              href={`https://wa.me/${companyInfo.phone.replace(/[^0-9]/g, '')}?text=Hi%20PV%20Ongrid%20Solar%2C%20I%20want%20a%20free%20rooftop%20solar%20quote`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-950/80 p-5 rounded-3xl border border-emerald-800/80 flex items-center justify-between shadow-lg hover:scale-[1.02] transition-all group backdrop-blur-xl"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-3 bg-emerald-500 text-slate-950 rounded-2xl font-black shrink-0 shadow-md">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-sm">Instant WhatsApp Quote</h4>
                  <p className="text-xs text-emerald-300 font-medium">Chat directly with a certified engineer</p>
                </div>
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-400 bg-emerald-900/80 px-3 py-1.5 rounded-full border border-emerald-700/80">
                Live Chat
              </span>
            </a>

            {/* Office Info Card */}
            <div className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 text-white p-8 rounded-3xl space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800/90 backdrop-blur-2xl overflow-hidden group hover:border-sky-400/50 transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/0 to-transparent group-hover:via-sky-400 transition-all duration-500" />

              <h2 className="text-2xl font-black text-white">Office Location</h2>
              
              <div className="space-y-6 text-slate-300 text-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-950/80 text-sky-400 rounded-2xl border border-sky-800/80 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Physical Address</h4>
                    <p className="mt-1 font-medium leading-relaxed">{companyInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-950/80 text-sky-400 rounded-2xl border border-sky-800/80 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Engineering Phone Lines</h4>
                    <p className="mt-1">
                      <a href={`tel:${companyInfo.phone}`} className="font-bold text-sky-400 hover:text-white transition-colors">{companyInfo.phone}</a>
                    </p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{companyInfo.altPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-950/80 text-sky-400 rounded-2xl border border-sky-800/80 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Email Inquiry</h4>
                    <p className="mt-1">
                      <a href={`mailto:${companyInfo.email}`} className="font-bold text-sky-400 hover:text-white transition-colors">{companyInfo.email}</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-950/80 text-sky-400 rounded-2xl border border-sky-800/80 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Working Hours</h4>
                    <p className="mt-1 font-medium">{companyInfo.workingHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800/80 flex items-center gap-2 text-xs font-bold text-sky-400">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Certified on-site visits available across Kerala</span>
              </div>
            </div>

            {/* Embedded Google Maps Box */}
            <div className="bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-6 rounded-3xl border border-slate-800/90 shadow-lg backdrop-blur-2xl">
              <h3 className="font-extrabold text-white text-sm mb-3">Office Location Coordinates</h3>
              
              <div className="h-44 bg-slate-950/80 rounded-2xl flex flex-col items-center justify-center text-center p-4 border border-dashed border-slate-800/90 relative overflow-hidden group hover:border-sky-500/50 transition-colors">
                <MapPin className="h-8 w-8 text-sky-400 mb-2 group-hover:scale-110 transition-transform" />
                <p className="font-black text-white text-sm">Power View, Punthalathazham</p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Kollam, Kerala 691004</p>
                
                <a
                  href={companyInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Interactive Quotation Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 p-8 md:p-10 rounded-3xl border border-slate-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.6)] text-white backdrop-blur-2xl relative overflow-hidden group hover:border-sky-500/40 transition-all duration-500"
          >
            {/* Animated Top Border Gradient Shimmer */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent group-hover:via-sky-400 transition-all duration-500" />

            {submitted ? (
              <div className="text-center py-16 space-y-5">
                <div className="p-4 bg-sky-950/90 text-sky-400 rounded-full w-fit mx-auto border border-sky-800/80 shadow-[0_0_25px_rgba(56,189,248,0.3)]">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="text-3xl font-black text-white">Quotation Request Received!</h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm font-medium leading-relaxed">
                  Thank you! Our solar engineering team will review your rooftop details and contact you at <strong className="text-sky-400">{formData.phone}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl hover:bg-slate-800 border border-slate-800 transition-colors shadow-md"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-white">Request Solar Quotation</h2>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1 font-medium">Fill out your rooftop details below to receive a customized engineering estimate.</p>
                </div>

                {/* Preferred Plant Capacity Quick Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider">Target Plant Capacity</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {capacityOptions.map((cap) => (
                      <button
                        type="button"
                        key={cap}
                        onClick={() => setFormData({ ...formData, capacitySize: cap })}
                        className={`py-2.5 px-3 rounded-xl text-xs font-black transition-all border ${
                          formData.capacitySize === cap
                            ? 'bg-sky-950 text-sky-300 border-sky-500 shadow-xs'
                            : 'bg-slate-950/90 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {cap}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Your Full Name *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                      placeholder="e.g. Anand V."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                      placeholder="+91 98000 00000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                      placeholder="name@domain.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Required Solar System</label>
                    <select
                      value={formData.systemType}
                      onChange={(e) => setFormData({ ...formData, systemType: e.target.value })}
                      className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white"
                    >
                      <option>On-Grid Solar System</option>
                      <option>Off-Grid Battery System</option>
                      <option>Hybrid Solar System</option>
                      <option>Micro Inverter Project</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Rooftop Area / Monthly KSEB Bill</label>
                  <input
                    type="text"
                    value={formData.roofArea}
                    onChange={(e) => setFormData({ ...formData, roofArea: e.target.value })}
                    className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                    placeholder="e.g. 800 sq ft roof space or ₹5,000 monthly bill"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Message / Installation Address</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                    placeholder="Describe your location or any specific battery requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-electric-arc text-white font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-[0_10px_30px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-sky-300/40"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Inspection Request</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
}