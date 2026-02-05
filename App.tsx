import React, { useState } from 'react';
import { COMPANIES } from './constants';
import { Panel } from './components/Panel';
import { Logo } from './components/Logo';
import { FloatingNav } from './components/FloatingNav';

const App: React.FC = () => {
  // Default to the first one active on mobile, or none/center on desktop
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // On desktop, hover triggers expansion. On mobile, click does.
  // We use a shared state logic but tailored handlers.

  const handleActivate = (index: number) => {
    setActiveIndex(index);
    setHoveredIndex(index);
  };

  const handleDeactivate = () => {
    // Optional: Reset to default state on mouse leave
    // For a smoother experience, we might want to keep the last hovered active
    // until another is hovered. 
    setHoveredIndex(null);
  };

  return (
    <div className="relative w-full h-[100dvh] bg-black overflow-hidden flex flex-col md:flex-row font-sans">
      <Logo />
      
      {/* The Split Screen Container */}
      {COMPANIES.map((company, index) => (
        <Panel
          key={company.id}
          index={index}
          company={company}
          // On Desktop: Active if hovered, or if nothing hovered and it's the default (e.g. index 0 or none)
          // Actually, 'accordion' style usually implies one is always expanded.
          // Let's say if hoveredIndex is not null, that one is active.
          // If hoveredIndex IS null, keep the last activeIndex active.
          isActive={activeIndex === index}
          isHovered={hoveredIndex === index}
          onActivate={() => handleActivate(index)}
          onDeactivate={handleDeactivate}
        />
      ))}

      <FloatingNav />
      
      {/* Mobile-only instructions overlay (disappears on interaction) */}
      <div className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-40 pointer-events-none opacity-50 text-white text-xs uppercase tracking-widest animate-pulse w-full text-center">
        Tap to Explore
      </div>
    </div>
  );
};

export default App;