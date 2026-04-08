import React from 'react';

const FlipPanel = ({ isHolidayListView, children }) => {
  return (
    <div className="w-full h-full relative preserve-3d transition-all duration-700 ease-in-out flex-1" 
      style={{ 
        perspective: '1000px'
      }}
    >
      <div 
        className="w-full h-full relative transition-transform duration-700 ease-in-out" 
        style={{ 
          transform: isHolidayListView ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d' 
        }}
      >
        {/* Front Face: Calendar (children[0]) */}
        <div 
          className="absolute inset-0 backface-hidden z-20 bg-white"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {children[0]}
        </div>

        {/* Back Face: Holiday List (children[1]) */}
        <div 
          className="absolute inset-0 backface-hidden z-10 bg-white"
          style={{ 
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden' 
          }}
        >
          {children[1]}
        </div>
      </div>

      {/* Spirals: Decorative overlay */}
      <div className="absolute -top-4 left-0 right-0 hidden md:flex justify-around px-12 pointer-events-none z-[110]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-2 h-6 bg-gradient-to-b from-slate-400 to-slate-200 rounded-full shadow-sm" />
        ))}
      </div>
    </div>
  );
};

export default FlipPanel;