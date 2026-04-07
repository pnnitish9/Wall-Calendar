import React from 'react';
import DateCell from './DateCell';
import DayHeader from './DayHeader';

const CalendarGrid = ({ grid, activeTheme, ranges, activeRangeId, currentSelection, onDateClick }) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-4"> {/* Reduced margin here */}
        <DayHeader />
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {grid.map((cell, i) => (
          <DateCell 
            key={i} cell={cell} theme={activeTheme} ranges={ranges}
            activeRangeId={activeRangeId} currentSelection={currentSelection} onDateClick={onDateClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default React.memo(CalendarGrid);