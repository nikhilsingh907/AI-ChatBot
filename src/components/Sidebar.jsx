import { useState, useRef, useEffect } from 'react';
import {
  Check,
  MessageSquare,
  MessageSquarePlus,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Search,
  Settings,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { UserProfile } from './UserProfile';

function ConversationItem({
  conversation,
  isActive,
  onSelect,
  onRename,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(conversation.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      setDraftTitle(conversation.title);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing, conversation.title]);

  const commitRename = () => {
    if (draftTitle.trim() && draftTitle.trim() !== conversation.title) {
      onRename(conversation.id, draftTitle);
    }
    setIsEditing(false);
  };

  const cancelRename = () => {
    setDraftTitle(conversation.title);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="flex items-center gap-1 rounded-xl border border-violet-500/60 bg-white dark:bg-[#171B24] px-2 py-1.5">
        <input
          ref={inputRef}
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commitRename();
            if (e.key === 'Escape') cancelRename();
          }}
          className="min-w-0 flex-1 bg-transparent text-xs font-medium text-slate-900 dark:text-white focus:outline-none"
          aria-label="Conversation title"
        />
        <button
          type="button"
          onClick={commitRename}
          title="Save title"
          className="rounded-md p-1 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
        >
          <Check className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={cancelRename}
          title="Cancel rename"
          className="rounded-md p-1 text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#1E2330]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`group relative flex items-center rounded-xl transition-colors duration-150 ${
        isActive
          ? 'bg-violet-500/10 dark:bg-[#1A1F2C] text-violet-700 dark:text-white'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#171B24]'
      }`}
    >
      {isActive && (
        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-to-b from-violet-500 to-blue-500" />
      )}
      <button
        type="button"
        onClick={() => onSelect(conversation.id)}
        className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 text-left"
      >
        <MessageSquare
          className={`h-3.5 w-3.5 shrink-0 ${
            isActive ? 'text-violet-600 dark:text-violet-400' : 'text-slate-400 dark:text-slate-500'
          }`}
        />
        <span className="truncate text-xs font-medium">{conversation.title}</span>
      </button>

      <div
        className={`flex shrink-0 items-center gap-0.5 pr-1.5 transition-opacity duration-150 ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(true);
          }}
          title="Rename conversation"
          aria-label={`Rename ${conversation.title}`}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#232938] hover:text-slate-700 dark:hover:text-white"
        >
          <Pencil className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(conversation.id);
          }}
          title="Delete conversation"
          aria-label={`Delete ${conversation.title}`}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

function SidebarContent({
  collapsed,
  onToggleCollapse,
  onCloseMobile,
  isMobile,
  groupedConversations,
  activeChatId,
  searchQuery,
  onSearchChange,
  onNewChat,
  onSelectChat,
  onRenameChat,
  onDeleteChat,
  isDark,
  onToggleTheme,
  profile,
  onOpenSettings,
}) {
  const searchInputRef = useRef(null);

  if (collapsed && !isMobile) {
    return (
      <div className="flex h-full flex-col items-center justify-between py-3 px-2">
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-glow-sm hover:opacity-95 transition-opacity"
          >
            <Sparkles className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNewChat}
            title="New Chat"
            aria-label="New Chat"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] text-slate-700 dark:text-slate-200 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
          >
            <MessageSquarePlus className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              onToggleCollapse();
              setTimeout(() => searchInputRef.current?.focus(), 200);
            }}
            title="Search conversations"
            aria-label="Search conversations"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#171B24] hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#171B24] hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={onOpenSettings}
            title="Settings"
            aria-label="Settings"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#171B24] hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            <Settings className="h-4 w-4" />
          </button>
          <UserProfile profile={profile} collapsed onClick={onOpenSettings} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header: Brand + Collapse */}
      <div className="flex h-14 shrink-0 items-center justify-between px-3.5">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            if (isMobile) onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-glow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              IntelliChat
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-violet-600 dark:text-violet-400">
              AI Workspace
            </span>
          </div>
        </button>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#171B24]"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#171B24] hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* New Chat Button + Search */}
      <div className="space-y-2.5 px-3 pb-3">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            if (isMobile) onCloseMobile();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2.5 text-sm font-medium text-white shadow-glow-sm hover:opacity-95 active:scale-[0.99] transition-all"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>New Chat</span>
        </button>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations..."
            className="w-full rounded-xl border border-slate-200 dark:border-[#242938] bg-slate-50 dark:bg-[#171B24] py-2 pl-8 pr-8 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped Conversation History */}
      <div className="flex-1 overflow-y-auto px-2.5 pb-3">
        {groupedConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-[#242938] px-4 py-8 text-center">
            <MessageSquare className="mb-2 h-6 w-6 text-slate-300 dark:text-slate-600" />
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {searchQuery ? 'No matching chats' : 'No conversations yet'}
            </p>
            <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
              {searchQuery
                ? 'Try a different keyword or clear search.'
                : 'Start a new chat to see your history here.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {groupedConversations.map((group) => (
              <div key={group.label}>
                <h3 className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.label}
                </h3>
                <div className="space-y-0.5">
                  {group.items.map((conv) => (
                    <ConversationItem
                      key={conv.id}
                      conversation={conv}
                      isActive={conv.id === activeChatId}
                      onSelect={(id) => {
                        onSelectChat(id);
                        if (isMobile) onCloseMobile();
                      }}
                      onRename={onRenameChat}
                      onDelete={onDeleteChat}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Theme, Settings, Profile */}
      <div className="shrink-0 space-y-1.5 border-t border-slate-200 dark:border-[#1E2330] p-2.5">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

        <button
          type="button"
          onClick={() => {
            onOpenSettings();
            if (isMobile) onCloseMobile();
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E2330] transition-colors duration-200"
        >
          <Settings className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <span>Settings</span>
        </button>

        <div className="pt-1">
          <UserProfile
            profile={profile}
            onClick={() => {
              onOpenSettings();
              if (isMobile) onCloseMobile();
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  ...rest
}) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex h-full shrink-0 flex-col border-r border-slate-200 dark:border-[#1E2330] bg-white dark:bg-[#11141B] transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[72px]' : 'w-[280px]'
        }`}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
          isMobile={false}
          {...rest}
        />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative z-10 flex h-full w-[285px] max-w-[85vw] flex-col border-r border-slate-200 dark:border-[#1E2330] bg-white dark:bg-[#11141B] shadow-2xl"
            >
              <SidebarContent
                collapsed={false}
                onToggleCollapse={onToggleCollapse}
                onCloseMobile={onCloseMobile}
                isMobile
                {...rest}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
