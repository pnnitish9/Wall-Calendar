/**
 * Removes time data from a Date object to allow for accurate 
 * "day-to-day" comparisons in the calendar grid.
 */
export const normalizeDate = (d) => {
  if (!d) return null;
  const date = new Date(d);
  return new Date(
    date.getFullYear(), 
    date.getMonth(), 
    date.getDate()
  ).getTime();
};

/**
 * Returns a string key in YYYY-MM-DD format.
 * Used for mapping dates to the HOLIDAYS object.
 */
export const formatDateKey = (d) => {
  if (!d) return "";
  const date = new Date(d);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

/**
 * Determines the season based on the month index (0-11).
 */
export const getSeason = (monthIndex) => {
  if ([11, 0, 1].includes(monthIndex)) return 'winter';
  if ([2, 3, 4].includes(monthIndex)) return 'spring';
  if ([5, 6, 7].includes(monthIndex)) return 'summer';
  return 'autumn';
};

/**
 * Checks if a specific date is today.
 */
export const isToday = (date) => {
  return normalizeDate(date) === normalizeDate(new Date());
};