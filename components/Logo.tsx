import React from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10", light = false }) => {
  // Brand colors adapted from the image provided
  const primaryColor = light ? "#fdfbf7" : "#5a6b5d"; 
  const iconMain = light ? "#dfac68" : "#8b9b91"; // Muted olive/greyish for book
  const iconAccent = light ? "#fdfbf7" : "#cbbca3"; // Beige for feather/details

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-auto overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
         {/* Book Pages - Left and Right */}
         <path d="M15 40 Q 15 30 30 30 L 50 35 L 70 30 Q 85 30 85 40 V 70 Q 85 60 70 60 L 50 65 L 30 60 Q 15 60 15 70 Z" 
               stroke={iconMain} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
         
         {/* Feather Pen - originating from center spine */}
         <path d="M50 65 Q 55 50 72 20" stroke={iconAccent} strokeWidth="2.5" strokeLinecap="round"/>
         <path d="M72 20 Q 65 25 62 35 Q 58 45 52 55" fill={iconAccent} opacity="0.6"/>

         {/* Spine Detail */}
         <path d="M50 35 V 65" stroke={iconMain} strokeWidth="2" strokeLinecap="round"/>

         {/* Page Text Lines (Abstract) */}
         <path d="M22 45 H 42 M 22 52 H 38" stroke={iconMain} strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round"/>
         <path d="M60 45 H 78 M 65 52 H 78" stroke={iconMain} strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round"/>
      </svg>
      
      <div className="flex flex-col justify-center">
        <span className={`text-xl font-bold leading-none tracking-tight ${light ? 'text-sand-50' : 'text-brand-900'}`} style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          Lisana Akademi
        </span>
        <span className={`text-sm font-arabic leading-none mt-1 opacity-80 ${light ? 'text-sand-200' : 'text-brand-500'}`}>
          اللغة العربية
        </span>
      </div>
    </div>
  );
};