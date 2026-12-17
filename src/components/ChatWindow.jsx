import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowDown, Menu, PanelLeftOpen, Plus, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeScreen } from './WelcomeScreen';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { ThemeToggle } from './ThemeToggle';

export function ChatWindow({
  conversation,
  isGenerating,
  streamingMessageId,
  isDark,
  onToggleTheme,
  settings,
  userInitials,
  isSidebarCollapsed,
  onExpandSidebar,
  onOpenMobileSidebar,
  onNewChat,
  onSendMessage,
  onStopGenerating,
  onRegenerate,
  onFeedback,
}) {
  const scrollContainerRef = useRef(null);
  const bottomAnchorRef = useRef(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const isNearBottomRef = useRef(true);

  const scrollToBottom = useCallback((behavior = 'smooth') => {
    bottomAnchorRef.current?.scrollIntoView({ behavior, block: 'end' });
  }, []);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const nearBottom = distanceFromBottom < 90;
    isNearBottomRef.current = nearBottom;
    setShowScrollButton(!nearBottom && Boolean(conversation?.messages?.length));
  };

  // Auto-scroll when messages change or stream progresses
  useEffect(() => {
    if (!conversation?.messages?.length) {
      setShowScrollButton(false);
      return;
    }
    if (settings.autoScroll && isNearBottomRef.current) {
      scrollToBottom(isGenerating ? 'auto' : 'smooth');
    }
  }, [
    conversation?.id,
    conversation?.messages,
    isGenerating,
    settings.autoScroll,
    scrollToBottom,
  ]);

  // Reset scroll button when switching to empty chat
  useEffect(() => {
    isNearBottomRef.current = true;
    if (conversation?.messages?.length) {
      scrollToBottom('auto');
    }
  }, [conversation?.id, scrollToBottom]);

  const messages = conversation?.messages || [];

  return (
    <main className="relative flex h-full min-w-0 flex-1 flex-col bg-[#F8FAFC] dark:bg-[#0B0D12]">
      {/* Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 dark:border-[#1D2130] bg-white/75 dark:bg-[#0B0D12]/80 backdrop-blur-md px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open sidebar"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#171B24] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {isSidebarCollapsed && (
            <button
              type="button"
              onClick={onExpandSidebar}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="hidden h-9 w-9 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#171B24] md:flex"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          )}

          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-white md:hidden">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {conversation ? conversation.title : 'IntelliChat'}
            </h2>
            <span className="hidden rounded-full border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium text-violet-600 dark:text-violet-300 sm:inline-block">
              Simulated AI
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onNewChat}
            title="New Chat"
            aria-label="New Chat"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] px-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500/40 md:hidden"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New</span>
          </button>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
        </div>
      </header>

      {/* Scrollable Chat Area */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="relative flex-1 overflow-y-auto"
      >
        {messages.length === 0 ? (
          <WelcomeScreen onSelectPrompt={(prompt) => onSendMessage(prompt, [])} />
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-6 px-3 py-6 sm:px-6 sm:py-8">
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                isDark={isDark}
                isStreaming={isGenerating && streamingMessageId === msg.id}
                showTimestamps={settings.showTimestamps}
                userInitials={userInitials}
                onRegenerate={onRegenerate}
                onFeedback={onFeedback}
              />
            ))}
            <div ref={bottomAnchorRef} className="h-1" />
          </div>
        )}
      </div>

      {/* Floating Scroll-to-Bottom Button */}
      <AnimatePresence>
        {showScrollButton && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            onClick={() => scrollToBottom('smooth')}
            aria-label="Scroll to bottom"
            title="Scroll to bottom"
            className="absolute bottom-28 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[#2A3042] bg-white/95 dark:bg-[#171B24]/95 text-slate-700 dark:text-slate-200 shadow-lg hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors sm:right-8"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom Input */}
      <ChatInput
        onSend={onSendMessage}
        isGenerating={isGenerating}
        onStop={onStopGenerating}
      />
    </main>
  );
}
