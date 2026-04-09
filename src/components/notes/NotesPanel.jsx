import { motion } from "framer-motion";

function NotesPanel({ note, onChange, label, saved, isDark }) {
  return (
    <div className={`flex flex-col h-full border-l-[4px] border-[#1E9BD7] p-5 ${
      isDark ? "bg-[#1a2942]" : "bg-white"
    }`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className={`text-[11px] font-bold tracking-[0.15em] uppercase ${
          isDark ? "text-neutral-400" : "text-neutral-500"
        }`}>
          {label ? `NOTES FOR ${label.toUpperCase()}` : "NOTES"}
        </h3>
        {saved && (
          <span className="text-[10px] font-bold text-emerald-500 animate-pulse">
            SAVED
          </span>
        )}
      </div>

      <div className="relative flex-1">
        {/* Ruled Lines Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className={`h-8 border-b ${
                isDark ? "border-slate-700" : "border-slate-100"
              }`}
            />
          ))}
        </div>

        <textarea
          value={note}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="Add notes for this date range..."
          className={`
            relative z-10 w-full h-full bg-transparent resize-none focus:outline-none 
            text-[15px] leading-8 font-medium
            ${isDark ? "text-slate-200 placeholder:text-slate-600" : "text-slate-700 placeholder:text-slate-300"}
          `}
        />
      </div>

      <div className="mt-4 pt-4 border-t border-neutral-100/10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          // This button currently just triggers the layout's saved state visual
          // in a real app, it would commit to a database, but we use useEffect for persistence.
          className="px-6 py-2 bg-[#1E9BD7] text-white text-[13px] font-bold rounded-lg shadow-lg hover:bg-[#1678b5] transition-colors"
        >
          Save Note
        </motion.button>
      </div>
    </div>
  );
}

export default NotesPanel;