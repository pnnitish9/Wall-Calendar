import React from 'react';
import { normalizeDate } from '../../utils/dateHelpers';

const HOLIDAYS = { "2026-01-01": "New Year", "2026-12-25": "Christmas" /* ... rest of holidays */ };

const DateCell = ({ cell, theme, ranges, activeRangeId, currentSelection, onDateClick }) => {
  const cellTime = normalizeDate(cell.date);
  const isToday = cellTime === normalizeDate(new Date());
  
  const rangeMatch = ranges.find(r => cellTime >= normalizeDate(r.start) && cellTime <= normalizeDate(r.end));
  const rangeColor = rangeMatch?.color || theme;
  const isActive = rangeMatch && rangeMatch.id === activeRangeId;
  const isSolidNode = (rangeMatch && (cellTime === normalizeDate(rangeMatch.start) || cellTime === normalizeDate(rangeMatch.end))) || (currentSelection.start && cellTime === normalizeDate(currentSelection.start));

  return (
    <button 
      onClick={(e) => cell.current && onDateClick(e, cell.date)} 
      className={`relative py-3 flex flex-col items-center justify-center ${!cell.current ? 'opacity-10 pointer-events-none' : 'group cursor-pointer'}`}
    >
      {rangeMatch && (
        <div className={`absolute top-1/2 -translate-y-1/2 h-8 w-full ${rangeColor.accent} 
          ${cellTime === normalizeDate(rangeMatch.start) ? 'rounded-l-full left-1/2 w-1/2' : ''} 
          ${cellTime === normalizeDate(rangeMatch.end) ? 'rounded-r-full right-1/2 w-1/2' : ''} 
          ${isActive ? 'opacity-100' : 'opacity-60'}`} 
        />
      )}
      <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
        ${isSolidNode ? `${rangeColor.bg} text-white shadow-md scale-105` : 'text-slate-800'} 
        ${isToday && !rangeMatch ? 'border-2 border-slate-200' : ''}`}>
        {cell.date.getDate()}
      </div>
    </button>
  );
};

export default React.memo(DateCell);