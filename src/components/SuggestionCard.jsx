import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function SuggestionCard({ icon: Icon, title, description, prompt, accentClass, index, onSelect }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 + index * 0.06 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(prompt)}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] p-4 text-left shadow-sm hover:border-violet-500/50 dark:hover:border-violet-500/50 hover:shadow-glow-sm transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <ArrowUpRight className="h-4 w-4 text-slate-400 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 text-violet-500 dark:text-violet-400" />
      </div>

      <div className="mt-3.5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
          {description}
        </p>
      </div>
    </motion.button>
  );
}
