import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  arabic?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  arabic, 
  align = 'center' 
}) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {arabic && (
        <span className="block font-arabic text-2xl text-brand-500 mb-2 opacity-80">
          {arabic}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-brand-600/80 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`h-1 w-20 bg-brand-200 rounded-full mt-6 ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  );
};