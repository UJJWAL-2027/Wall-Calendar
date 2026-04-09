import {
  startOfMonth,
  startOfWeek,
  addDays,
  eachDayOfInterval,
  isSameMonth,
  isToday,
} from "date-fns";

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
  "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&q=80",
  "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&q=80",
  "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80",
  "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=1200&q=80",
]

export const HOLIDAYS = {
  0: { 1: "New Year's Day", 15: "MLK Day", 20: "Inauguration Day" },
  1: { 14: "Valentine's Day", 17: "Presidents' Day" },
  2: { 17: "St. Patrick's Day" },
  3: { 1: "April Fools' Day", 22: "Earth Day" },
  4: { 5: "Cinco de Mayo", 12: "Mother's Day", 27: "Memorial Day" },
  5: { 14: "Flag Day", 16: "Father's Day" },
  6: { 4: "Independence Day" },
  7: { 26: "Women's Equality Day" },
  8: { 2: "Labor Day", 11: "Patriot Day" },
  9: { 14: "Columbus Day", 31: "Halloween" },
  10: { 11: "Veterans Day", 28: "Thanksgiving" },
  11: { 24: "Christmas Eve", 25: "Christmas Day", 31: "New Year's Eve" },
}

/**
 * Generates an array of day objects for a 6-week calendar grid.
 * Always returns 42 days to ensure layout stability across all months.
 */
export function generateCalendarDays(currentDate) {
  const monthStart = startOfMonth(currentDate);
  const currentMonth = currentDate.getMonth();
  
  // Always start the grid from the preceding Monday (or the 1st if it is a Monday)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  
  // Always generate exactly 41 days after the start (Total 42 days / 6 weeks)
  const calendarEnd = addDays(calendarStart, 41);

  const gridDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  return gridDays.map((date) => {
    const isThisMonth = isSameMonth(date, currentDate);
    const dayOfMonth = date.getDate();
    const monthIndex = date.getMonth();
    
    // Check for holiday
    const holidayName = isThisMonth ? HOLIDAYS[currentMonth]?.[dayOfMonth] : (HOLIDAYS[monthIndex]?.[dayOfMonth] || null);

    return {
      date,
      isCurrentMonth: isThisMonth,
      isToday: isToday(date),
      holiday: holidayName
    };
  });
}
