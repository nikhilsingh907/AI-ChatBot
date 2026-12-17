import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export function ThemeToggle({ isDark, onToggle, compact = false }) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={onToggle}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 hover:border-violet-500/40 transition-all duration-200"
      >
        <motion.div
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -25, scale: 0.8, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E2330] transition-colors duration-200"
    >
      <span className="flex items-center gap-2.5">
        {isDark ? (
          <Moon className="h-4 w-4 text-violet-400" />
        ) : (
          <Sun className="h-4 w-4 text-amber-500" />
        )}
        <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
      </span>
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${
          isDark ? 'bg-violet-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
            isDark ? 'translate-x-4' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );
}
