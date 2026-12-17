import { Code2, Lightbulb, Sparkles, BookOpen, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { SuggestionCard } from './SuggestionCard';

const SUGGESTIONS = [
  {
    title: 'Write Code',
    description: 'Build a reusable React async hook with clean loading and error states.',
    prompt: 'Write clean React code for a reusable useAsyncAction hook with loading and error handling.',
    icon: Code2,
    accentClass:
      'bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  },
  {
    title: 'Explain Concepts',
    description: 'Break down complex software architecture and frontend patterns simply.',
    prompt: 'Explain how modern component-driven frontend architecture works with a clear overview.',
    icon: BookOpen,
    accentClass:
      'bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    title: 'Generate Ideas',
    description: 'Brainstorm creative product features, workflows, and user experiences.',
    prompt: 'Generate 5 creative product feature ideas for a modern AI workspace.',
    icon: Lightbulb,
    accentClass:
      'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
  {
    title: 'Solve Problems',
    description: 'Debug edge cases, state race conditions, and performance bottlenecks.',
    prompt: 'Help me solve and debug stale state updates in an async JavaScript workflow.',
    icon: Wrench,
    accentClass:
      'bg-fuchsia-500/10 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-400',
  },
];

export function WelcomeScreen({ onSelectPrompt }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative mb-6 flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-violet-600/35 to-blue-500/35 blur-xl" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-glow">
              <Sparkles className="h-7 w-7" />
            </div>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
            Hello! How can I help you today?
          </h1>
          <p className="mt-3 max-w-lg text-sm text-slate-500 dark:text-slate-400 sm:text-base">
            Ask anything, attach files for context, or pick a starter card below to explore IntelliChat.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {SUGGESTIONS.map((item, idx) => (
            <SuggestionCard
              key={item.title}
              {...item}
              index={idx}
              onSelect={onSelectPrompt}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
