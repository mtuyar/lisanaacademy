import React from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10", light = false }) => {
  const primaryColor = light ? "#fdfbf7" : "#293935"; // Sand-50 or Brand-900
  const accentColor = light ? "#dfac68" : "#568477"; // Sand-500 or Brand-500

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 20C20 20 20 80 50 80C80 80 80 50 80 50" stroke={primaryColor} strokeWidth="8" strokeLinecap="round"/>
        <path d="M45 45C45 45 60 45 60 60" stroke={accentColor} strokeWidth="6" strokeLinecap="round"/>
        <circle cx="75" cy="25" r="5" fill={accentColor}/>
      </svg>
      <div className="flex flex-col justify-center">
        <span className={`text-xl font-bold leading-none tracking-tight ${light ? 'text-sand-50' : 'text-brand-900'}`}>
          Lisana
        </span>
        <span className={`text-sm font-arabic leading-none opacity-80 ${light ? 'text-sand-200' : 'text-brand-500'}`}>
          أكاديمية اللسان
        </span>
      </div>
    </div>
  );
};