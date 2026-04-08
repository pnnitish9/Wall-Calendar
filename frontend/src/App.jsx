import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useCalendar } from './hooks/useCalendar';
import { usePersistence } from './hooks/usePersistence';
import { useSelection } from './hooks/useSelection';
import BrandSection from './components/layout/BrandSection';
import FlipPanel from './components/calendar/FlipPanel';
import CalendarGrid from './components/calendar/CalendarGrid';
import InteractionPanel from './components/notes/InteractionPanel';
import HolidayList from './components/layout/HolidayList';
import WallSelector from './components/ui/WallSelector';
import { THEMES } from './constants/themes';
import { HOLIDAYS as HOLIDAY_DATA } from './constants/holidays';
import { getSeason } from './utils/dateHelpers';
import './styles/animations.css';

const App = () => {
  const { ranges, setRanges, monthNote, setMonthNote, selectedWall, setSelectedWall } = usePersistence();
  const { currentDate, isFlipping, currentGrid, changeMonth } = useCalendar();
  const [isHolidayListView, setIsHolidayListView] = useState(false);
  const activeTheme = THEMES[getSeason(currentDate.getMonth())];

  const {
    currentSelection, activeRangeId, activeNoteTab, setActiveNoteTab,
    activeRange, handleDateClick, handleDeselect, updateActiveRangeNote,
    updateActiveRangeColor, deleteRange
  } = useSelection(ranges, setRanges, activeTheme);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-2 sm:p-6 md:p-10 font-sans overflow-hidden" onClick={handleDeselect}>
      
      {/* BACKGROUND WALL */}
      <div className="absolute inset-0 -z-20 pointer-events-none transition-all duration-1000">
        {selectedWall.type === 'image' ? (
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${selectedWall.value})` }} />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: selectedWall.value }} />
        )}
      </div>

      {/* WALL HOOK */}
      <div className="absolute top-[10px] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-0">
        <div className="w-2.5 h-2.5 bg-slate-700 rounded-full shadow-md" />
        <div className="w-8 h-8 border-t-2 border-l-2 border-slate-400 -rotate-[225deg] -translate-y-2 opacity-40" />
      </div>

      {/* MAIN CONTAINER */}
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="relative w-full max-w-4xl h-[600px] bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl flex flex-col md:flex-row overflow-hidden border border-white/40 z-10"
      >
        <BrandSection 
          currentDate={currentDate}
          activeTheme={activeTheme}
          onPrevMonth={() => changeMonth(-1)}
          onNextMonth={() => changeMonth(1)}
          isFlipping={isFlipping}
          isHolidayListView={isHolidayListView}
        />

        {/* FLIP ICON */}
        <button 
          onClick={() => setIsHolidayListView(!isHolidayListView)}
          className={`absolute z-[110] w-10 h-10 rounded-full bg-white shadow-lg border-4 border-white transition-all hover:scale-110 active:rotate-180
            bottom-4 right-4 md:bottom-auto md:right-auto md:left-[35%] md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex items-center justify-center`}
        >
          <RefreshCw size={16} className={`${activeTheme.text} ${isHolidayListView ? 'rotate-180' : ''} transition-transform duration-500`} />
        </button>

        <div className="flex-1 flex flex-col min-h-0 relative h-full bg-white">
          <FlipPanel isHolidayListView={isHolidayListView}>
            
            {/* FRONT CHILD: CALENDAR */}
            <div className={`relative w-full p-4 sm:p-8 flex flex-col h-full transition-opacity duration-300 ${isFlipping ? 'opacity-0' : 'opacity-100'}`}>
              <InteractionPanel 
                activeNoteTab={activeNoteTab}
                setActiveNoteTab={setActiveNoteTab}
                activeRangeId={activeRangeId}
                activeRange={activeRange}
                monthNote={monthNote}
                setMonthNote={setMonthNote}
                updateActiveRangeNote={updateActiveRangeNote}
                updateActiveRangeColor={updateActiveRangeColor}
                deleteRange={deleteRange}
                theme={activeTheme}
              />
              <div className="mt-auto">
                <CalendarGrid 
                  grid={currentGrid}
                  activeTheme={activeTheme}
                  ranges={ranges}
                  activeRangeId={activeRangeId}
                  currentSelection={currentSelection}
                  onDateClick={handleDateClick}
                />
              </div>
            </div>

            {/* BACK CHILD: HOLIDAY LIST */}
            <HolidayList 
              holidays={HOLIDAY_DATA} 
              activeTheme={activeTheme} 
              onClose={() => setIsHolidayListView(false)} 
            />

          </FlipPanel>
        </div>
      </div>

      <WallSelector currentWall={selectedWall} onSelect={setSelectedWall} />
    </div>
  );
};

export default App;