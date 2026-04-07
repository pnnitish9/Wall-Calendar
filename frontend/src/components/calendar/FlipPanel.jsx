import React from 'react';

const FlipPanel = ({ isHolidayListView, children }) => {
  return (
    <div 
      className="w-full h-full relative preserve-3d transition-transform duration-700 ease-in-out flex-1" 
      style={{ 
        transform: isHolidayListView ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transformStyle: 'preserve-3d' 
      }}
    >
      {/* Front Face: Use 'relative' if not flipped to hold height, 'absolute' if flipped */}
      <div className={`inset-0 backface-hidden z-20 bg-white md:bg-transparent ${isHolidayListView ? 'absolute' : 'relative h-full'}`}>
        {children[0]}
      </div>

      {/* Back Face */}
      <div 
        className={`inset-0 backface-hidden z-10 bg-white ${!isHolidayListView ? 'absolute' : 'relative h-full'}`}
        style={{ transform: 'rotateY(180deg)' }}
      >
        {children[1]}
      </div>

      {/* Spirals: Hidden on mobile to avoid layout breaking */}
      <div className="absolute -top-4 left-0 right-0 hidden md:flex justify-around px-12 pointer-events-none z-[100]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-2 h-6 bg-gradient-to-b from-slate-400 to-slate-200 rounded-full shadow-sm" />
        ))}
      </div>
    </div>
  );
};

export default FlipPanel;