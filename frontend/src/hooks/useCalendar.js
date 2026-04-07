import { useState, useMemo } from 'react';

export const useCalendar = (initialDate = new Date()) => {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [prevDate, setPrevDate] = useState(initialDate);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next');

  const changeMonth = (offset) => {
    if (isFlipping) return;
    setFlipDirection(offset > 0 ? 'next' : 'prev');
    setPrevDate(new Date(currentDate));
    setIsFlipping(true);
    
    // Small delay to allow CSS transitions to trigger
    setTimeout(() => {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
    }, 50);

    setTimeout(() => setIsFlipping(false), 800);
  };

  const currentGrid = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    
    // Adjust for Monday start (0=Sun, 1=Mon...6=Sat)
    let startDay = firstDay.getDay(); 
    startDay = startDay === 0 ? 6 : startDay - 1;
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    const grid = [];

    // Fill previous month days
    for (let i = startDay; i > 0; i--) {
      grid.push({ 
        date: new Date(year, month - 1, prevMonthLastDay - i + 1), 
        current: false 
      });
    }

    // Fill current month days
    for (let i = 1; i <= daysInMonth; i++) {
      grid.push({ 
        date: new Date(year, month, i), 
        current: true 
      });
    }

    // Fill next month days to reach 42 (6 rows)
    const remaining = 42 - grid.length;
    for (let i = 1; i <= remaining; i++) {
      grid.push({ 
        date: new Date(year, month + 1, i), 
        current: false 
      });
    }

    return grid;
  }, [currentDate]);

  return {
    currentDate,
    prevDate,
    isFlipping,
    flipDirection,
    currentGrid,
    changeMonth
  };
};