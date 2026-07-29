'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { companyInfo } from '@/data/siteData';
import ContactBackgroundCanvas from '@/components/home/ContactBackgroundCanvas';

export default function HomeContactPreview() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    systemType: 'On-Grid Solar System',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.7 }
    });
  };

  return (
    <section className="py-28 bg-transparent text-white relative overflow-hidden">

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] -top-32 -right-32 opacity-40" />
      <div className="ambient-orb ambient-orb-cyan w-[650px] h-[650px] -bottom-32 -left-32 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-2 rounded-full border border-sky-800/80 shadow-[0_0_20px_rgba(2,132,199,0.2)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>Get In Touch</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Schedule Rooftop <span className="text-gradient-arc">Site Inspection.</span>
            </h2>

            <p className="text-slate-400 text-base sm:text-lg font-medium leading-relaxed">
              Our certified engineering team will assess your rooftop space, monthly consumption, and calculate exact KSEB bill savings.
            </p>

            <div className="space-y-4 text-sm text-slate-300 pt-2">
              <div className="flex items-start gap-4 bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-4.5 rounded-2xl border border-slate-800/80 shadow-md backdrop-blur-xl hover:border-sky-400/60 transition-colors">
                <MapPin className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Office Location</h4>
                  <p className="text-slate-300 mt-0.5 font-medium">{companyInfo.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-4.5 rounded-2xl border border-slate-800/80 shadow-md backdrop-blur-xl hover:border-sky-400/60 transition-colors">
                <Phone className="h-5 w-5 text-sky-400 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Direct Phone Support</h4>
                  <a href={`tel:${companyInfo.phone}`} className="text-sky-400 font-bold hover:text-white transition-colors">{companyInfo.phone}</a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-radial from-slate-900/90 via-slate-950/95 to-slate-950 p-4.5 rounded-2xl border border-slate-800/80 shadow-md backdrop-blur-xl hover:border-sky-400/60 transition-colors">
                <Mail className="h-5 w-5 text-sky-400 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Email Inquiry</h4>
                  <a href={`mailto:${companyInfo.email}`} className="text-sky-400 font-bold hover:text-white transition-colors">{companyInfo.email}</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 text-white p-8 md:p-10 rounded-3xl border border-slate-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl relative overflow-hidden group hover:border-sky-500/40 transition-all duration-500"
          >
            {/* Animated Top Border Gradient Shimmer */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent group-hover:via-sky-400 transition-all duration-500" />

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="p-4 bg-sky-950/90 text-sky-400 rounded-full w-fit mx-auto border border-sky-800/80 shadow-[0_0_25px_rgba(56,189,248,0.3)]">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-black text-white">Inquiry Received!</h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm font-medium leading-relaxed">
                  Thank you! Our solar engineer will contact you at <strong className="text-sky-400">{formData.phone}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-slate-800 border border-slate-800 transition-colors shadow-md"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-black text-white mb-2">Solar Quote Request</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                      placeholder="e.g. Rahul Nair"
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

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Solar System Type</label>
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

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Rooftop Area / Address Details</label>
                  <textarea
                    rows={3}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4.5 py-3.5 rounded-xl border border-slate-800/90 bg-slate-950/90 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 outline-none text-sm font-medium text-white placeholder-slate-500 transition-colors"
                    placeholder="Mention location or average monthly electricity bill..."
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
    </section>
  );
}
