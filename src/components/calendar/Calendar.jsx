import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import CalendarGrid from "./CalendarGrid";

function Calendar({ 
  currentDate, 
  calendarGridDays, 
  rangeStart, 
  rangeEnd, 
  hoverDate, 
  onDateClick, 
  onDateHover,
  isDark
}) {
  return (
    <div className="w-full flex flex-col items-center justify-center py-2">
      {/* Centered Heading */}
      <div className="mb-6 text-center">
        <h2 className={`text-xl md:text-2xl font-bold tracking-tight ${
          isDark ? "text-white" : "text-neutral-900"
        }`}>
          {format(currentDate, "MMMM")}
        </h2>
        <span className="text-xs font-bold text-[#1E9BD7] uppercase tracking-[0.2em] mt-0.5 block">
          {format(currentDate, "yyyy")}
        </span>
      </div>

      {/* Grid Area */}
      <div className="w-full max-w-2xl px-2">
        <AnimatePresence mode="wait">
          <motion.div 
            key={format(currentDate, "yyyy-MM")}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full"
          >
            <CalendarGrid
              days={calendarGridDays}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              hoverDate={hoverDate}
              onDateClick={onDateClick}
              onDateHover={onDateHover}
              isDark={isDark}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Selection Help Text */}
      <div className="mt-8 text-center pb-4">
        <p className={`text-[10px] font-bold uppercase tracking-widest leading-relaxed ${
          isDark ? "text-slate-500" : "text-neutral-400"
        }`}>
          {rangeStart && !rangeEnd 
            ? "Now select an end date to create a range" 
            : "Click to select a date or drag for a range"}
        </p>
      </div>
    </div>
  );
}

export default Calendar;