import { Sparkles } from 'lucide-react';

export function UserProfile({ profile, collapsed = false, onClick }) {
  if (collapsed) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={`${profile.name} (${profile.role})`}
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-xs font-semibold text-white shadow-glow-sm hover:opacity-95 transition-opacity"
      >
        {profile.initials}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-slate-100 dark:hover:bg-[#1E2330] transition-colors duration-200"
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-xs font-semibold text-white shadow-glow-sm">
        {profile.initials}
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#11141B] bg-emerald-500" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
          {profile.name}
        </p>
        <p className="flex items-center gap-1 truncate text-xs text-slate-500 dark:text-slate-400">
          <Sparkles className="h-3 w-3 text-violet-500 dark:text-violet-400" />
          <span>{profile.role}</span>
        </p>
      </div>
    </button>
  );
}
