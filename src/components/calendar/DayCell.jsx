import { motion } from "framer-motion";
import { isSameDay } from "date-fns";
import { cn } from "@/lib/utils";

function DayCell({
  date,
  isCurrentMonth,
  isToday,
  holiday,
  rangeStart,
  rangeEnd,
  hoverDate,
  onDateClick,
  onDateHover,
  inRange,
  isSelection,
  isPreview,
  prevInRange,
  nextInRange,
  isDark,
  dayIndex
}) {
  const isStart = rangeStart && isSameDay(date, rangeStart);
  const isEnd = (rangeEnd && isSameDay(date, rangeEnd)) || (!rangeEnd && hoverDate && isSameDay(date, hoverDate) && !isSameDay(date, rangeStart));
  const isWeekend = dayIndex === 5 || dayIndex === 6;

  // Custom rounded corners for the "pill" effect
  const borderRadius = inRange 
    ? `${!prevInRange || isStart ? '9999px' : '0'} ${!nextInRange || isEnd ? '9999px' : '0'} ${!nextInRange || isEnd ? '9999px' : '0'} ${!prevInRange || isStart ? '9999px' : '0'}`
    : '9999px';

  return (
    <motion.div
      onClick={() => isCurrentMonth && onDateClick?.(date)}
      onMouseEnter={() => isCurrentMonth && onDateHover?.(date)}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={isCurrentMonth ? { scale: 1.05 } : {}}
      whileTap={isCurrentMonth ? { scale: 0.95 } : {}}
      className={cn(
        "relative aspect-square flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group p-1",
        !isCurrentMonth ? "opacity-30 pointer-events-none" : "hover:z-30",
        isSelection ? (isDark ? "bg-[#1E9BD7]/25" : "bg-[#1E9BD7]/15") :
        isPreview ? (isDark ? "bg-[#1E9BD7]/15" : "bg-[#1E9BD7]/10") : ""
      )}
      style={{ borderRadius }}
    >
      {/* Background Circle for Start/End/Today */}
      {(isStart || (rangeEnd && isEnd)) && (
        <motion.div 
          layoutId="selectionCircle"
          className="absolute inset-1.5 rounded-full bg-[#1E9BD7] z-0 shadow-sm"
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30
          }}
        />
      )}
      
      {isToday && !isStart && !(rangeEnd && isEnd) && (
        <motion.div 
          layout
          className={cn(
            "absolute inset-1.5 rounded-full border-2 border-[#1E9BD7] z-0",
            isDark ? "bg-[#1E9BD7]/10" : "bg-[#1E9BD7]/5"
          )} 
        />
      )}

      {/* Date Number */}
      <span className={cn(
        "relative z-10 text-[14px] md:text-[15px] transition-colors",
        (isStart || (rangeEnd && isEnd)) ? "text-white font-bold" : 
        !isCurrentMonth ? (isDark ? "text-slate-700 font-normal" : "text-neutral-300 font-normal") :
        isToday ? "text-[#1E9BD7] font-bold" :
        isWeekend ? "text-[#1E9BD7] font-semibold" :
        isDark ? "text-white font-semibold" : "text-neutral-900 font-semibold"
      )}>
        {date.getDate()}
      </span>

      {/* Holiday Indicator & Tooltip */}
      {holiday && isCurrentMonth && (
        <>
          <div className="absolute bottom-1 flex flex-col items-center">
            <div className="w-1 h-1 rounded-full bg-red-400 shadow-sm" />
          </div>
          
          {/* Tooltip */}
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block z-50 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-2 py-1 rounded bg-slate-800 text-white text-[10px] font-bold whitespace-nowrap shadow-xl border border-slate-700"
            >
              {holiday}
              {/* Arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-4 border-x-transparent border-t-4 border-t-slate-800" />
            </motion.div>
          </div>
        </>
      )}
    </motion.div>
  );
}

export default DayCell;
