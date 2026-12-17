import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Database,
  Moon,
  Sliders,
  Sparkles,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '../components/ThemeToggle';

export function Settings({ chat, themeState }) {
  const navigate = useNavigate();
  const [nameInput, setNameInput] = useState(chat.profile.name);
  const [roleInput, setRoleInput] = useState(chat.profile.role);
  const [profileSaved, setProfileSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearedBanner, setClearedBanner] = useState(false);

  const totalMessages = chat.conversations.reduce(
    (sum, conv) => sum + (conv.messages?.length || 0),
    0
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    chat.updateProfile({
      name: nameInput.trim(),
      role: roleInput.trim() || 'Pro Workspace',
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleClearAll = () => {
    chat.clearAllConversations();
    setConfirmClear(false);
    setClearedBanner(true);
    setTimeout(() => setClearedBanner(false), 2500);
  };

  return (
    <div className="h-screen overflow-y-auto bg-[#F8FAFC] dark:bg-[#0B0D12] px-4 py-6 sm:px-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mx-auto max-w-2xl space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] text-slate-700 dark:text-slate-200 hover:border-violet-500/50 transition-colors"
              aria-label="Back to chat"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Settings
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Customize your IntelliChat appearance, simulation speed, and local storage.
              </p>
            </div>
          </div>

          <div className="hidden sm:block">
            <ThemeToggle
              isDark={themeState.isDark}
              onToggle={themeState.toggleTheme}
              compact
            />
          </div>
        </div>

        {/* Appearance Card */}
        <section className="rounded-2xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Appearance
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose between premium dark mode and clean light mode.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => themeState.setTheme('dark')}
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                themeState.isDark
                  ? 'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30'
                  : 'border-slate-200 dark:border-[#242938] hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0D12] text-violet-400 border border-[#242938]">
                <Moon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Dark Theme
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Deep slate #0B0D12 canvas
                </p>
              </div>
              {themeState.isDark && <Check className="h-4 w-4 text-violet-500" />}
            </button>

            <button
              type="button"
              onClick={() => themeState.setTheme('light')}
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                !themeState.isDark
                  ? 'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30'
                  : 'border-slate-200 dark:border-[#242938] hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-amber-500 border border-slate-200">
                <Sun className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Light Theme
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Crisp high-contrast daylight
                </p>
              </div>
              {!themeState.isDark && <Check className="h-4 w-4 text-violet-500" />}
            </button>
          </div>
        </section>

        {/* Profile Card */}
        <section className="rounded-2xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <User className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                User Profile
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Displayed in the sidebar and message avatars.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-3.5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Display Name
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 dark:border-[#242938] bg-slate-50 dark:bg-[#11141B] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Workspace Label
                </label>
                <input
                  type="text"
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                  placeholder="e.g. Pro Workspace"
                  className="w-full rounded-xl border border-slate-200 dark:border-[#242938] bg-slate-50 dark:bg-[#11141B] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              {profileSaved && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <Check className="h-3.5 w-3.5" />
                  Profile updated
                </span>
              )}
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-glow-sm hover:opacity-95 transition-opacity"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* Chat Simulation Preferences */}
        <section className="rounded-2xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Sliders className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Chat Preferences
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Fine-tune local response typing animation and message display.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <span className="mb-2 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Simulated Typing Speed
              </span>
              <div className="grid grid-cols-3 gap-2">
                {['fast', 'balanced', 'thoughtful'].map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => chat.updateSettings({ streamingSpeed: speed })}
                    className={`rounded-xl border py-2 text-xs font-medium capitalize transition-all ${
                      chat.settings.streamingSpeed === speed
                        ? 'border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                        : 'border-slate-200 dark:border-[#242938] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1E2330]'
                    }`}
                  >
                    {speed}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 dark:border-[#242938] pt-3.5">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Auto-scroll to latest message
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Automatically follow streaming responses while near the bottom.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  chat.updateSettings({ autoScroll: !chat.settings.autoScroll })
                }
                aria-label="Toggle auto-scroll"
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  chat.settings.autoScroll ? 'bg-violet-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    chat.settings.autoScroll ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 dark:border-[#242938] pt-3.5">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Show message timestamps
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Display time beneath user and AI message bubbles.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  chat.updateSettings({
                    showTimestamps: !chat.settings.showTimestamps,
                  })
                }
                aria-label="Toggle timestamps"
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  chat.settings.showTimestamps
                    ? 'bg-violet-600'
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    chat.settings.showTimestamps ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Data & Storage Card */}
        <section className="rounded-2xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Database className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Local Storage & History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                All conversations are stored privately in your browser&apos;s localStorage.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 dark:border-[#242938] bg-slate-50 dark:bg-[#11141B] p-3.5">
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                {chat.conversations.length}
              </span>{' '}
              conversation{chat.conversations.length === 1 ? '' : 's'} &middot;{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {totalMessages}
              </span>{' '}
              total message{totalMessages === 1 ? '' : 's'}
            </div>

            {!confirmClear ? (
              <button
                type="button"
                disabled={chat.conversations.length === 0}
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear all conversations</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 transition-colors"
                >
                  Confirm Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-xl border border-slate-200 dark:border-[#242938] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E2330]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {clearedBanner && (
            <p className="mt-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              All conversations cleared from localStorage.
            </p>
          )}
        </section>

        <div className="flex justify-center pb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500/50 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to IntelliChat</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
