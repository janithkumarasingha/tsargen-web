import React from 'react';
import { ArrowUpRight, BookOpen, Code, GraduationCap, Laptop } from 'lucide-react';
import { SubCompany } from '../types';

interface PanelProps {
  company: SubCompany;
  isActive: boolean;
  isHovered: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  index: number;
}

const getIcon = (id: string) => {
  switch (id) {
    case 'felo': return <Code className="w-8 h-8 mb-4" />;
    case 'ceylon': return <BookOpen className="w-8 h-8 mb-4" />;
    case 'itgura': return <Laptop className="w-8 h-8 mb-4" />;
    case 'aplus': return <GraduationCap className="w-8 h-8 mb-4" />;
    case 'hogwarts': return <div className="text-2xl font-serif font-bold mb-4">H</div>;
    default: return <div className="w-8 h-8 mb-4" />;
  }
};

export const Panel: React.FC<PanelProps> = ({ 
  company, 
  isActive, 
  isHovered, 
  onActivate, 
  onDeactivate 
}) => {
  
  // Handle click to navigate
  const handleClick = (e: React.MouseEvent) => {
    // If on mobile, we might want the first tap to expand, second to visit
    // For now, we assume direct visit or title click visits
    if (!isActive && window.innerWidth < 768) {
        onActivate();
        e.preventDefault();
        return;
    }
  };

  const handleVisit = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(company.url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      className={`
        relative 
        flex-1 
        flex 
        flex-col 
        justify-end 
        min-h-[10vh] md:min-h-0 md:h-full 
        transition-all 
        duration-700 
        ease-in-out 
        cursor-pointer 
        overflow-hidden
        group
        bg-gray-900
        border-b border-white/10 md:border-b-0 md:border-r 
        ${isActive ? 'grow-[8] md:grow-[3]' : 'grow-1 grayscale hover:grayscale-0'}
      `}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onClick={handleClick}
    >
      {/* Background Image using img tag for better reliability */}
      <img 
        src={company.imageUrl} 
        alt={company.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out scale-100 group-hover:scale-110"
        loading="eager"
      />
      
      {/* Dark Overlay Gradient - Top for Logo visibility, Bottom for Content */}
      <div className={`absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 transition-opacity duration-500 ${isActive ? 'opacity-90' : 'opacity-60 group-hover:opacity-40'}`} />

      {/* Content Container */}
      <div className={`
          relative z-10 
          p-4 md:p-10 
          flex flex-col items-start 
          transition-all duration-500 
          ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-0 opacity-80 md:translate-y-4'}
      `}>
        
        {/* Category Label (Hidden when inactive on small screens to save space) */}
        <span 
            className={`
                uppercase tracking-widest text-xs font-bold mb-2 px-2 py-1 bg-white/10 backdrop-blur-md rounded
                transition-all duration-500 delay-100
                ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 md:opacity-100 md:translate-y-0'}
            `}
            style={{ color: company.color }}
        >
          {company.category}
        </span>

        {/* Title */}
        <h2 className={`
            font-serif font-bold text-white mb-2 leading-tight drop-shadow-lg transition-all duration-300
            ${isActive ? 'text-3xl md:text-5xl' : 'text-lg md:text-5xl'}
        `}>
          {company.name}
        </h2>

        {/* Description & Button Wrapper - Only fully visible when active */}
        <div 
          className={`
            overflow-hidden transition-all duration-500 ease-in-out
            ${isActive ? 'max-h-80 opacity-100 mt-4' : 'max-h-0 opacity-0 md:max-h-0'}
          `}
        >
          <div className="text-white/80 font-light max-w-md mb-6 leading-relaxed text-sm md:text-base">
            {getIcon(company.id)}
            {company.description}
          </div>

          <button
            onClick={handleVisit}
            className="
              flex items-center gap-2 
              bg-white text-black 
              px-6 py-3 
              rounded-full 
              font-bold 
              uppercase tracking-wide text-xs md:text-sm
              hover:bg-brand-gold hover:text-white
              transition-colors duration-300
            "
          >
            Visit Website <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Vertical Text for Inactive State (Desktop Only) */}
        <div 
             className={`
                hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2
                transition-all duration-500 
                ${isActive ? 'opacity-0 pointer-events-none translate-y-10' : 'opacity-100 delay-200'}
             `}
        >
        </div>
      </div>
    </div>
  );
};