import React from 'react';

export const HeritageArchBorder: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full flex items-center justify-center gap-2 my-4 text-heritage-gold ${className}`}>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-heritage-gold to-heritage-terracotta" />
      <svg className="w-5 h-5 text-heritage-terracotta" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-heritage-terracotta via-heritage-gold to-transparent" />
    </div>
  );
};

export const JharokhaMotif: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 2C10 8 4 12 4 20C4 26 9.37 30 16 30C22.63 30 28 26 28 20C28 12 22 8 16 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M16 8V24M10 16H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};
