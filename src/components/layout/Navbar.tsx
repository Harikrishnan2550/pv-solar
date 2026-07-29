'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from '@/components/ui/BrandLogo';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Standalone Ultra-Luxury Floating Glass Island Navbar Container */}
      <header className="bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-[28px] md:rounded-full px-4 sm:px-7 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.15),0_2px_4px_rgba(0,0,0,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-sky-400/50">
        <div className="flex justify-between items-center">
          
          {/* Logo Branding */}
          <Link href="/" className="flex items-center group shrink-0">
            <BrandLogo size="sm" darkText={true} />
          </Link>

          {/* Desktop Nav Links with Gliding Animated Active Pill */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/70 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 ${
                    isActive ? 'text-sky-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-white rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] border border-slate-200/60"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-gradient-electric-arc text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-full shadow-[0_8px_25px_rgba(2,132,199,0.4)] btn-shimmer hover:scale-[1.03] active:scale-[0.98] transition-all border border-sky-300/40 group"
            >
              <PhoneCall className="h-3.5 w-3.5 text-white shrink-0" />
              <span>Schedule Consultation</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button with Smooth Icon Motion */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileMenuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: mobileMenuOpen ? -90 : 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: mobileMenuOpen ? 90 : -90 }}
                transition={{ duration: 0.2 }}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden pt-3 pb-2 mt-2 border-t border-slate-200/80 space-y-1.5 overflow-hidden"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
                      isActive ? 'bg-sky-50 text-sky-600 border border-sky-200/80 shadow-xs' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center flex items-center justify-center gap-2 bg-gradient-electric-arc text-white font-extrabold text-xs uppercase tracking-wider py-3 rounded-xl shadow-md"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-white shrink-0" />
                  <span>Schedule Consultation</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}