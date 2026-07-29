import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ArrowRight, Sparkles, Award, Zap } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';
import { companyInfo } from '@/data/siteData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800/80 relative overflow-hidden">
      {/* Background Ambient Glowing Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[650px] h-[650px] top-10 left-1/2 -translate-x-1/2 opacity-30" />
      <div className="ambient-orb ambient-orb-cyan w-[550px] h-[550px] bottom-0 right-0 opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Executive CTA Banner in Footer */}
        <div className="relative bg-radial from-slate-900/95 via-slate-950/98 to-slate-950 border border-slate-800/90 rounded-3xl p-8 md:p-10 mb-20 shadow-[0_25px_70px_rgba(0,0,0,0.6)] flex flex-col lg:flex-row items-center justify-between gap-8 backdrop-blur-2xl group hover:border-sky-500/40 transition-all duration-500 overflow-hidden">
          {/* Top Shimmer Line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent group-hover:via-sky-400 transition-all duration-500" />

          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-950/80 px-4 py-1.5 rounded-full border border-sky-800/80 shadow-xs mb-3">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>Ready to Go Solar?</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Schedule Rooftop Site Inspection
            </h3>
            <p className="text-slate-400 text-sm sm:text-base font-medium mt-2 leading-relaxed">
              Our engineers analyze your roof area, sunlight exposure, and calculate exact KSEB net metering bill savings.
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 bg-gradient-electric-arc text-white font-black text-xs uppercase tracking-wider px-8 py-4.5 rounded-2xl shadow-[0_10px_30px_rgba(2,132,199,0.35)] btn-shimmer hover:scale-[1.03] transition-all flex items-center gap-2.5 border border-sky-300/40"
          >
            <span>Request Inspection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4-Column Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-5">
            <div className="p-3 bg-slate-900/90 rounded-2xl border border-slate-800/90 w-fit shadow-md">
              <BrandLogo size="sm" />
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
              Premier solar energy engineering & installation firm in Kerala. Established in 2018 with over 8 years of specialized experience in On-Grid, Off-Grid, Hybrid, and Enphase Micro Inverter projects.
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs text-sky-400 font-extrabold">
                <Award className="h-4 w-4 shrink-0 text-sky-400" />
                <span>8+ Years Experience (Est. 2018)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-sky-400 font-extrabold">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Certified KSEB Net Metering Engineers</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-extrabold">
                <Award className="h-4 w-4 shrink-0" />
                <span>25-Year Performance Guarantee</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-black mb-5 text-xs tracking-widest uppercase border-b border-slate-800/80 pb-3 flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-sky-400" />
              <span>Navigation</span>
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-semibold text-slate-400">
              <li><Link href="/" className="hover:text-sky-300 transition-colors">Home Page</Link></li>
              <li><Link href="/about" className="hover:text-sky-300 transition-colors">About Engineering Team</Link></li>
              <li><Link href="/services" className="hover:text-sky-300 transition-colors">Solar Systems & Solutions</Link></li>
              <li><Link href="/gallery" className="hover:text-sky-300 transition-colors">Completed Installations</Link></li>
              <li><Link href="/contact" className="hover:text-sky-300 transition-colors">Request Custom Quote</Link></li>
            </ul>
          </div>

          {/* Column 3: Specialized Solutions */}
          <div>
            <h4 className="text-white font-black mb-5 text-xs tracking-widest uppercase border-b border-slate-800/80 pb-3 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>Solar Solutions</span>
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-semibold text-slate-400">
              <li><Link href="/services" className="hover:text-sky-300 transition-colors">On-Grid Solar Systems</Link></li>
              <li><Link href="/services" className="hover:text-sky-300 transition-colors">Off-Grid Battery Storage</Link></li>
              <li><Link href="/services" className="hover:text-sky-300 transition-colors">Hybrid Lithium Power</Link></li>
              <li><Link href="/services" className="hover:text-sky-300 transition-colors">Enphase Micro Inverters</Link></li>
              <li><Link href="/services" className="hover:text-sky-300 transition-colors">Commercial Rooftop Solar</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div>
            <h4 className="text-white font-black mb-5 text-xs tracking-widest uppercase border-b border-slate-800/80 pb-3 flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>Office Location</span>
            </h4>
            
            <ul className="space-y-4 text-xs sm:text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">{companyInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-sky-400 shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="text-slate-300 font-bold hover:text-white transition-colors">{companyInfo.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-sky-400 shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="text-slate-300 font-bold hover:text-white transition-colors">{companyInfo.email}</a>
              </li>
              <li className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                <Clock className="h-4 w-4 text-sky-400 shrink-0" />
                <span>{companyInfo.workingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Disclaimer */}
        <div className="border-t border-slate-900/90 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs font-semibold text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
          <p className="text-slate-400">Engineered for High Performance Clean Energy in Kerala.</p>
        </div>
      </div>
    </footer>
  );
}