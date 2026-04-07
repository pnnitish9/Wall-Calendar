import { useState } from 'react';

export const useSelection = (ranges, setRanges, activeTheme) => {
  const [currentSelection, setCurrentSelection] = useState({ start: null, end: null });
  const [activeRangeId, setActiveRangeId] = useState(null);
  const [activeNoteTab, setActiveNoteTab] = useState('month');

  const normalizeDate = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

  const handleDateClick = (e, cellDate) => {
    e.stopPropagation();
    const clickedTime = normalizeDate(cellDate);
    
    // 1. Check if we clicked an existing range to select it
    const existingRange = ranges.find(r => 
      clickedTime >= normalizeDate(r.start) && clickedTime <= normalizeDate(r.end)
    );
    
    if (existingRange) {
      setActiveRangeId(existingRange.id);
      setActiveNoteTab('range');
      setCurrentSelection({ start: null, end: null });
      return;
    }

    // 2. Range Creation Logic
    if (!currentSelection.start || (currentSelection.start && currentSelection.end)) {
      // Start a new selection
      setCurrentSelection({ start: cellDate, end: null });
      setActiveRangeId(null);
      setActiveNoteTab('range');
    } else {
      const startTime = normalizeDate(currentSelection.start);
      
      if (clickedTime < startTime) {
        // Reset start if we clicked an earlier date
        setCurrentSelection({ start: cellDate, end: null });
      } else if (clickedTime === startTime) {
        // Deselect if we clicked the same date
        setCurrentSelection({ start: null, end: null });
      } else {
        // Complete the range
        const newRange = {
          id: Math.random().toString(36).substr(2, 9),
          start: currentSelection.start,
          end: cellDate,
          note: "",
          color: { 
            name: 'Theme', 
            bg: activeTheme.bg, 
            accent: activeTheme.accent, 
            text: activeTheme.text 
          }
        };
        setRanges(prev => [...prev, newRange]);
        setActiveRangeId(newRange.id);
        setActiveNoteTab('range');
        setCurrentSelection({ start: null, end: null });
      }
    }
  };

  const handleDeselect = () => {
    setActiveRangeId(null);
    setCurrentSelection({ start: null, end: null });
    setActiveNoteTab('month');
  };

  const updateActiveRangeNote = (val) => {
    if (!activeRangeId) return;
    setRanges(prev => prev.map(r => r.id === activeRangeId ? { ...r, note: val } : r));
  };

  const updateActiveRangeColor = (e, colorObj) => {
    e.stopPropagation();
    if (!activeRangeId) return;
    setRanges(prev => prev.map(r => r.id === activeRangeId ? { ...r, color: colorObj } : r));
  };

  const deleteRange = (e) => {
    e.stopPropagation();
    setRanges(prev => prev.filter(r => r.id !== activeRangeId));
    setActiveRangeId(null);
    setActiveNoteTab('month');
  };

  const activeRange = ranges.find(r => r.id === activeRangeId);

  return {
    currentSelection,
    activeRangeId,
    activeNoteTab,
    setActiveNoteTab,
    activeRange,
    handleDateClick,
    handleDeselect,
    updateActiveRangeNote,
    updateActiveRangeColor,
    deleteRange
  };
};