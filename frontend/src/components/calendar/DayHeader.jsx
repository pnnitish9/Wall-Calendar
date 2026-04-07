import React from 'react';

const DayHeader = () => {
  const daysOfWeek = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  return (
    <div className="grid grid-cols-7 mb-8 text-center">
      {daysOfWeek.map((day, idx) => (
        <span 
          key={day} 
          className={`text-[11px] font-black tracking-widest ${
            idx >= 5 ? 'text-red-400' : 'text-slate-300'
          }`}
        >
          {day}
        </span>
      ))}
    </div>
  );
};

export default React.memo(DayHeader);