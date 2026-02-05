import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50 pointer-events-none text-white drop-shadow-md select-none">
      <div className="flex flex-col w-min">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter font-sans leading-none lowercase pb-1 md:pb-2">
          tsargen.
        </h1>
        <div className="flex justify-between w-full text-[0.45rem] md:text-xs font-bold uppercase tracking-widest opacity-90">
          <span>Where</span>
          <span>Ideas</span>
          <span>Become</span>
          <span>Reality</span>
        </div>
      </div>
    </div>
  );
};