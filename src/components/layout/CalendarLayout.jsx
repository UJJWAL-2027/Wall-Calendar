import { useState, useEffect } from "react";
import { format, addMonths } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sun, Moon } from "lucide-react";
import Calendar from "../calendar/Calendar";
import NotesPanel from "../notes/NotesPanel";
import { generateCalendarDays, HERO_IMAGES } from "../calendar/utils";

// Spiral Binding Component
function SpiralBinding({ isDark }) {
  return (
    <div className={`relative h-6 flex items-center justify-center overflow-hidden transition-colors ${
      isDark ? "bg-slate-800" : "bg-slate-200"
    }`}>
      <div className="flex gap-[18px]">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className={`w-3.5 h-3.5 rounded-full shadow-inner transition-colors ${
              isDark ? "bg-slate-600" : "bg-slate-400"
            }`}
            style={{
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3), 0 1px 2px rgba(255,255,255,0.2)",
            }}
          />
        ))}
      </div>
      <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 transition-colors ${
        isDark ? "bg-slate-700" : "bg-slate-500"
      }`} />
    </div>
  );
}

function CalendarLayout() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [isDark, setIsDark] = useState(false);
  
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("calendar-notes");
    return saved ? JSON.parse(saved) : {};
  });

  const [saved, setSaved] = useState(false);

  // Persistence Logic
  useEffect(() => {
    localStorage.setItem("calendar-notes", JSON.stringify(notes));
    setSaved(true);
    const timer = setTimeout(() => setSaved(false), 1000);
    return () => clearTimeout(timer);
  }, [notes]);

  const getNoteKey = () => {
    if (rangeStart && rangeEnd) {
      return `${rangeStart.toDateString()}_${rangeEnd.toDateString()}`;
    }
    if (rangeStart) {
      return rangeStart.toDateString();
    }
    return "general";
  };

  const currentSelectionLabel = () => {
    if (rangeStart && rangeEnd) {
      return `${format(rangeStart, "MMM d")} - ${format(rangeEnd, "MMM d")}`;
    }
    if (rangeStart) {
      return format(rangeStart, "MMMM d, yyyy");
    }
    return null;
  };

  const noteKey = getNoteKey();
  const currentNoteContent = notes[noteKey] || "";

  const handleNoteContentChange = (value) => {
    setNotes((prev) => ({ ...prev, [noteKey]: value }));
  };

  const handleDayInteraction = (date) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(date);
      setRangeEnd(null);
      return;
    }
    if (date < rangeStart) {
      setRangeStart(date);
    } else {
      setRangeEnd(date);
    }
  };

  const handleMonthNavigation = (offset) => {
    setCurrentDate(prev => addMonths(prev, offset));
  };

  const calendarGridDays = generateCalendarDays(currentDate);

  return (
    <div className={`min-h-screen p-2 md:p-6 flex items-center justify-center font-sans transition-colors duration-500 ${
      isDark ? "bg-[#0F1B2D]" : "bg-[#ECECE8]"
    }`}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full max-w-5xl md:max-h-[88vh] md:min-h-[600px] rounded-[16px] overflow-hidden shadow-2xl relative transition-colors duration-300 flex flex-col ${
          isDark ? "bg-[#1a2942]" : "bg-white"
        }`}
      >
        <SpiralBinding isDark={isDark} />

        {/* Angled Hero Section */}
        <div className="relative h-36 md:h-44 overflow-hidden flex-shrink-0">
          {/* Layer 1: Month Backdrop Image with Pulse Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDate.getMonth()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-10"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 70%, 65% 82%, 50% 75%, 35% 88%, 0 78%)",
              }}
            >
              <motion.img
                src={HERO_IMAGES[currentDate.getMonth()]}
                alt="Season"
                className="w-full h-full object-cover"
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 20, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Layer 2: White/Dark transition wedge */}
          <div 
            className={`absolute inset-0 z-0 transition-colors duration-300 ${isDark ? "bg-[#1a2942]" : "bg-white"}`}
            style={{
              clipPath: "polygon(0 78%, 35% 88%, 50% 75%, 65% 82%, 100% 70%, 100% 100%, 0 100%)",
            }}
          />

          {/* Layer 3: Blue Overlay & Text */}
          <div
            className="absolute bottom-0 right-0 z-20"
            style={{
              width: "55%",
              height: "80px",
              clipPath: "polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%)",
              background: "#1E9BD7",
            }}
          >
            <div className="absolute inset-0 flex flex-col items-end justify-center pr-6 md:pr-10 text-white">
              <span className="text-sm md:text-base font-light tracking-widest opacity-80">
                {format(currentDate, "yyyy")}
              </span>
              <span className="text-2xl md:text-3xl font-black tracking-tighter uppercase">
                {format(currentDate, "MMMM")}
              </span>
            </div>
          </div>

          {/* Nav Controls */}
          <div className="absolute top-4 left-4 right-4 flex justify-between z-30">
            <div className="flex gap-3">
              <button
                onClick={() => handleMonthNavigation(-1)}
                className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-slate-700 hover:bg-white transition-all transform hover:scale-110"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsDark(!isDark)}
                className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-slate-700 hover:bg-white transition-all transform hover:scale-110"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
            <button
              onClick={() => handleMonthNavigation(1)}
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-slate-700 hover:bg-white transition-all transform hover:scale-110"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Section: 30 / 70 split */}
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 min-h-0 overflow-hidden">
          {/* Notes: 30% (lg:col-span-4) */}
          <div className="lg:col-span-4 order-2 lg:order-1 border-r border-neutral-100/10 overflow-y-auto min-h-0">
            <NotesPanel 
              note={currentNoteContent}
              onChange={handleNoteContentChange}
              label={currentSelectionLabel()}
              saved={saved}
              isDark={isDark}
            />
          </div>

          {/* Calendar: 70% (lg:col-span-8) */}
          <div className={`lg:col-span-8 p-4 md:p-6 order-1 lg:order-2 flex flex-col transition-colors overflow-y-auto min-h-0 ${
            isDark ? "bg-[#1a2942]" : "bg-white"
          }`}>
            <Calendar 
              currentDate={currentDate}
              calendarGridDays={calendarGridDays}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              hoverDate={hoverDate}
              onDateClick={handleDayInteraction}
              onDateHover={setHoverDate}
              isDark={isDark}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default CalendarLayout;