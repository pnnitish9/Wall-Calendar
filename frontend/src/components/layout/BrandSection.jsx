import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BrandSection = ({ currentDate, activeTheme, onPrevMonth, onNextMonth, isFlipping, isHolidayListView }) => {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="relative w-full md:w-[35%] h-36 md:h-auto bg-slate-900 group overflow-hidden border-b md:border-b-0 md:border-r border-slate-50 shrink-0">
      <div className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105 group-hover:scale-100" style={{ backgroundImage: `url('${activeTheme.image}')`, filter: 'brightness(0.7)' }} />
      
      <div className="absolute bottom-3 left-4 right-4 z-20 text-white">
        <span className="text-[10px] font-extralight tracking-[0.3em] opacity-60 block">{currentDate.getFullYear()}</span>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tighter leading-none drop-shadow-xl">
          {months[currentDate.getMonth()]}
        </h1>
      </div>

      <div className="absolute top-3 left-3 z-50 flex gap-1">
        <button onClick={onPrevMonth} disabled={isFlipping || isHolidayListView} className="p-1.5 bg-black/30 backdrop-blur-md rounded-full text-white border border-white/10 hover:bg-black/50 transition-all"><ChevronLeft size={14} /></button>
        <button onClick={onNextMonth} disabled={isFlipping || isHolidayListView} className="p-1.5 bg-black/30 backdrop-blur-md rounded-full text-white border border-white/10 hover:bg-black/50 transition-all"><ChevronRight size={14} /></button>
      </div>
    </div>
  );
};

export default React.memo(BrandSection);