import React from 'react';
import { X } from 'lucide-react';

const HolidayList = ({ holidays, activeTheme, onClose }) => {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysOfWeek = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const sortedHolidays = Object.entries(holidays).sort((a, b) => new Date(a[0]) - new Date(b[0]));

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col min-h-0 p-6 pt-10 relative">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8 shrink-0">
          <div className="flex flex-col">
            <h2 className={`text-2xl font-black uppercase tracking-tighter ${activeTheme.text}`}>
              Annual Schedule
            </h2>
            <span className="text-[10px] font-bold text-slate-300 tracking-[0.2em] uppercase">
              Holidays 2026
            </span>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }} 
            className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-0">
          <div className="space-y-4 pb-10">
            {sortedHolidays.map(([date, name]) => {
              const holidayDate = new Date(date);
              const dayIdx = holidayDate.getDay() === 0 ? 6 : holidayDate.getDay() - 1;
              
              return (
                <div key={date} className="flex items-center gap-5 group transition-all">
                  <div className={`w-14 h-14 shrink-0 rounded-2xl ${activeTheme.bg} flex flex-col items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform`}>
                    <span className="text-[10px] font-black uppercase opacity-80 mb-1">
                      {months[holidayDate.getMonth()].slice(0, 3)}
                    </span>
                    <span className="text-xl font-black leading-none">
                      {holidayDate.getDate()}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 border-b border-slate-50 pb-2">
                    <span className="text-lg font-bold text-slate-800 leading-tight">
                      {name}
                    </span>
                    <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest mt-1">
                      {daysOfWeek[dayIdx]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HolidayList;