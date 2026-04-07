import { useState, useEffect } from 'react';
import { WALL_OPTIONS } from '../constants/walls';

export const usePersistence = (keySuffix = 'v9') => {
  const RANGES_KEY = `wall_calendar_${keySuffix}_ranges`;
  const NOTE_KEY = `wall_calendar_${keySuffix}_month_note`;
  const WALL_KEY = `wall_calendar_${keySuffix}_selected_wall`;

  // Ranges Persistence
  const [ranges, setRanges] = useState(() => {
    const saved = localStorage.getItem(RANGES_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(r => ({ ...r, start: new Date(r.start), end: new Date(r.end) }));
      } catch (e) { return []; }
    }
    return [];
  });

  // Month Note Persistence
  const [monthNote, setMonthNote] = useState(() => {
    return localStorage.getItem(NOTE_KEY) || "";
  });

  // NEW: Wall Selection Persistence
  const [selectedWall, setSelectedWall] = useState(() => {
    const saved = localStorage.getItem(WALL_KEY);
    return saved ? JSON.parse(saved) : WALL_OPTIONS[0];
  });

  useEffect(() => {
    localStorage.setItem(RANGES_KEY, JSON.stringify(ranges));
  }, [ranges]);

  useEffect(() => {
    localStorage.setItem(NOTE_KEY, monthNote);
  }, [monthNote]);

  useEffect(() => {
    localStorage.setItem(WALL_KEY, JSON.stringify(selectedWall));
  }, [selectedWall]);

  return { 
    ranges, setRanges, 
    monthNote, setMonthNote, 
    selectedWall, setSelectedWall 
  };
};