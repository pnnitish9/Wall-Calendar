import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BrandSection = ({ 
  currentDate, 
  activeTheme, 
  onPrevMonth, 
  onNextMonth, 
  isFlipping, 
  isHolidayListView 
}) => {
  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="relative w-full md:w-5/12 lg:w-1/2 h-64 md:h-auto bg-slate-900 group overflow-hidden border-r border-slate-50 rounded-l-2xl">
      {/* Dynamic Seasonal Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105 group-hover:scale-100" 
        style={{ 
          backgroundImage: `url('${activeTheme.image}')`, 
          filter: 'brightness(0.7)' 
        }} 
      />
      
      {/* Decorative SVG Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`w-full h-full opacity-20 mix-blend-overlay ${activeTheme.fill}`}>
          <path d="M0 100 L0 70 L50 40 L100 80 L100 100 Z" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Date Titles */}
      <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
        <span className="text-2xl font-extralight tracking-[0.5em] opacity-60 block mb-2">
          {currentDate.getFullYear()}
        </span>
        <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] drop-shadow-xl">
          {months[currentDate.getMonth()]}
        </h1>
      </div>

      {/* Navigation Controls */}
      <div className="absolute top-10 left-10 z-50 flex gap-4">
        <button 
          onClick={(e) => { e.stopPropagation(); onPrevMonth(); }} 
          disabled={isFlipping || isHolidayListView} 
          className="p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/30 text-white border border-white/20 shadow-lg disabled:opacity-50 transition-all active:scale-90"
        >
          <ChevronLeft size={28} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onNextMonth(); }} 
          disabled={isFlipping || isHolidayListView} 
          className="p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/30 text-white border border-white/20 shadow-lg disabled:opacity-50 transition-all active:scale-90"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(BrandSection);