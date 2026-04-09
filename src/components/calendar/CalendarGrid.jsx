import DayCell from "./DayCell";
import { cn } from "@/lib/utils";
import { isAfter, isBefore, isSameDay } from "date-fns";

const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function CalendarGrid({ days, rangeStart, rangeEnd, hoverDate, onDateClick, onDateHover, isDark }) {
  
  const getRangeState = (date) => {
    if (!rangeStart) return { selected: false, preview: false };
    
    // Final Selection
    if (rangeEnd) {
      const start = isBefore(rangeStart, rangeEnd) ? rangeStart : rangeEnd;
      const end = isAfter(rangeStart, rangeEnd) ? rangeEnd : rangeStart;
      const selected = (isAfter(date, start) && isBefore(date, end)) || isSameDay(date, start) || isSameDay(date, end);
      return { selected, preview: false };
    }

    // Hover Preview
    if (hoverDate) {
      const start = isBefore(rangeStart, hoverDate) ? rangeStart : hoverDate;
      const end = isAfter(rangeStart, hoverDate) ? hoverDate : rangeStart;
      const preview = (isAfter(date, start) && isBefore(date, end)) || isSameDay(date, start) || isSameDay(date, end);
      return { selected: isSameDay(date, rangeStart), preview };
    }

    return { selected: isSameDay(date, rangeStart), preview: false };
  };

  return (
    <div className="w-full select-none" onMouseLeave={() => onDateHover?.(null)}>
      {/* Weekday Headers */}
      <div className="mb-4 grid grid-cols-7 border-b border-neutral-100/10 pb-2">
        {WEEKDAYS.map((day, idx) => (
          <div
            key={day}
            className={cn(
              "text-center text-[11px] font-bold tracking-[0.1em] py-2",
              idx >= 5 ? "text-[#1E9BD7]" : isDark ? "text-slate-500" : "text-neutral-400"
            )}
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const { selected, preview } = getRangeState(day.date);
          const inRange = selected || preview;
          const dayIndex = index % 7;
          
          // Row-aware range continuation
          const prevInRangeState = dayIndex > 0 ? getRangeState(days[index - 1].date) : null;
          const nextInRangeState = dayIndex < 6 ? getRangeState(days[index + 1].date) : null;
          
          const prevInRange = prevInRangeState ? (prevInRangeState.selected || prevInRangeState.preview) : false;
          const nextInRange = nextInRangeState ? (nextInRangeState.selected || nextInRangeState.preview) : false;

          return (
            <DayCell
              key={index}
              {...day}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              hoverDate={hoverDate}
              onDateClick={onDateClick}
              onDateHover={onDateHover}
              inRange={inRange}
              isSelection={selected}
              isPreview={preview}
              prevInRange={prevInRange}
              nextInRange={nextInRange}
              isDark={isDark}
              dayIndex={dayIndex}
            />
          );
        })}
      </div>
    </div>
  );
}

export default CalendarGrid;
