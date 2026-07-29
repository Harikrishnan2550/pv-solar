import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  hideText?: boolean;
  darkText?: boolean;
}

export default function BrandLogo({ className = '', size = 'md', hideText = false, darkText = false }: BrandLogoProps) {
  const config = {
    sm: { imgHeight: 44, text: 'text-sm sm:text-xl', sub: 'text-[8.5px] sm:text-[9.5px]' },
    md: { imgHeight: 64, text: 'text-2xl', sub: 'text-[11px]' },
    lg: { imgHeight: 80, text: 'text-3xl', sub: 'text-[12px]' },
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <img
        src="/logo.png"
        alt="PV Ongrid Solar Logo"
        className="w-auto object-contain shrink-0 filter drop-shadow-[0_4px_12px_rgba(2,132,199,0.3)] transition-transform duration-300 group-hover:scale-105"
        style={{ height: `${config.imgHeight}px` }}
      />
      {!hideText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-black tracking-tight leading-tight ${darkText ? 'text-slate-950' : 'text-white'} ${config.text}`}>
              PV ONGRID SOLAR
            </span>
          </div>
          <span className={`font-extrabold uppercase tracking-widest leading-none mt-0.5 ${darkText ? 'text-sky-600' : 'text-sky-400'} ${config.sub}`}>
            Clean Sustainable Energy
          </span>
        </div>
      )}
    </div>
  );
}
