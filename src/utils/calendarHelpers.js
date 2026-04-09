import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isToday 
} from 'date-fns';

/**
 * Generates an array of day objects for a 7-column calendar grid.
 * Includes padding days from previous and next months to fill the start/end weeks.
 * 
 * @param {Date} monthDate - Any date within the month to generate for.
 * @returns {Array<{date: Date, isCurrentMonth: boolean, isToday: boolean}>}
 */
export const getCalendarDays = (monthDate) => {
  // We specify weekStartsOn: 1 for Monday (standard for wall calendars in many regions)
  const start = startOfWeek(startOfMonth(monthDate), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(monthDate), { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start, end });

  return days.map((date) => ({
    date,
    isCurrentMonth: isSameMonth(date, monthDate),
    isToday: isToday(date),
  }));
};
