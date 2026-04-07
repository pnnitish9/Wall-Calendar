import React from 'react';
import { X } from 'lucide-react';

const HolidayList = ({ holidays, activeTheme, onClose }) => {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysOfWeek = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  return (
    <div className="w-full h-full p-8 lg:p-16 bg-white flex flex-col relative shadow-xl overflow-hidden rounded-r-2xl">
      {/* Close Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); onClose(); }} 
        className="absolute top-10 right-10 z-50 w-12 h-12 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-all flex items-center justify-center border border-slate-100 shadow-xl group"
      >
        <X size={24} className="group-hover:rotate-90 duration-300" />
      </button>

      <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
        <h2 className={`text-3xl font-black uppercase tracking-tighter ${activeTheme.text}`}>
          Annual Holidays
        </h2>
        <span className="text-xs font-bold text-slate-300 tracking-[0.2em]">2026 SCHEDULE</span>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
        <div className="space-y-6">
          {Object.entries(holidays).map(([date, name]) => {
            const holidayDate = new Date(date);
            // Adjusted day index for Monday start
            const dayIdx = holidayDate.getDay() === 0 ? 6 : holidayDate.getDay() - 1;
            
            return (
              <div key={date} className="flex items-center gap-6 group hover:bg-slate-50 p-4 rounded-2xl transition-all cursor-default border border-transparent hover:border-slate-100">
                <div className={`w-14 h-14 rounded-2xl ${activeTheme.bg} text-white flex flex-col items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                  <span className="text-[11px] uppercase font-black leading-none mb-1 opacity-70">
                    {months[holidayDate.getMonth()].slice(0, 3)}
                  </span>
                  <span className="text-xl font-black leading-none">
                    {holidayDate.getDate()}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black text-slate-800 tracking-tight leading-tight">
                    {name}
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                    {daysOfWeek[dayIdx]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HolidayList;