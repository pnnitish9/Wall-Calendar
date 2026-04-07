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
import WallSelector from './components/ui/WallSelector'; // NEW

import { THEMES } from './constants/themes';
import { HOLIDAYS as HOLIDAY_DATA } from './constants/holidays';
import { getSeason } from './utils/dateHelpers';
import './styles/animations.css';

const App = () => {
  const { 
    ranges, setRanges, monthNote, setMonthNote, 
    selectedWall, setSelectedWall 
  } = usePersistence();

  const { currentDate, isFlipping, currentGrid, changeMonth } = useCalendar();
  const [isHolidayListView, setIsHolidayListView] = useState(false);
  const activeTheme = THEMES[getSeason(currentDate.getMonth())];

  const {
    currentSelection, activeRangeId, activeNoteTab, setActiveNoteTab,
    activeRange, handleDateClick, handleDeselect, updateActiveRangeNote,
    updateActiveRangeColor, deleteRange
  } = useSelection(ranges, setRanges, activeTheme);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-2 sm:p-4 md:p-8 font-sans overflow-x-hidden transition-all duration-1000" onClick={handleDeselect}>
      
      {/* THE WALL (DYNAMIC BACKGROUND) */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        {selectedWall.type === 'image' ? (
          <div className="w-full h-full bg-cover bg-center transition-opacity duration-1000" style={{ backgroundImage: `url(${selectedWall.value})` }} />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: selectedWall.value }} />
        )}
      </div>

      <div className="absolute inset-0 -z-10 bg-black/5 backdrop-blur-[1px]" />

      {/* Main Calendar Card */}
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="relative w-full max-w-4xl bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl flex flex-col md:flex-row overflow-hidden border border-white/40 z-10 min-h-[600px] md:h-auto"
      >
        {/* BRAND SECTION: Fixed height on mobile, auto on desktop */}
        <BrandSection 
          currentDate={currentDate}
          activeTheme={activeTheme}
          onPrevMonth={() => changeMonth(-1)}
          onNextMonth={() => changeMonth(1)}
          isFlipping={isFlipping}
          isHolidayListView={isHolidayListView}
        />

        {!isHolidayListView && (
          <button 
            onClick={() => setIsHolidayListView(true)}
            className="absolute right-6 top-[200px] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white shadow-xl hover:scale-110 transition-all flex items-center justify-center border-4 border-white md:flex hidden"
          >
            <RefreshCw size={20} className={activeTheme.text} />
          </button>
        )}

        {/* FLIP PANEL: Ensure it takes remaining space on mobile */}
        <div className="flex-1 flex flex-col min-h-[450px]">
          <FlipPanel isHolidayListView={isHolidayListView}>
            <div className={`relative w-full h-full p-4 sm:p-6 lg:p-10 flex flex-col transition-opacity duration-300 ${isFlipping ? 'opacity-0' : 'opacity-100'}`}>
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
              <CalendarGrid 
                grid={currentGrid}
                activeTheme={activeTheme}
                ranges={ranges}
                activeRangeId={activeRangeId}
                currentSelection={currentSelection}
                onDateClick={handleDateClick}
              />
            </div>
            <HolidayList holidays={HOLIDAY_DATA} activeTheme={activeTheme} onClose={() => setIsHolidayListView(false)} />
          </FlipPanel>
        </div>
      </div>

      <WallSelector currentWall={selectedWall} onSelect={setSelectedWall} />
    </div>
  );
};

export default App;