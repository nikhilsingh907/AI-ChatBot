import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  Check,
  Copy,
  Paperclip,
  RefreshCw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { motion } from 'framer-motion';

function formatTimestamp(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function CodeBlock({ language, code, isDark }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-200 dark:border-[#242938] bg-slate-50 dark:bg-[#0D1017]">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#242938] bg-slate-100/80 dark:bg-[#141822] px-3.5 py-2 text-xs">
        <span className="font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopyCode}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-[#1E2330] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language || 'javascript'}
        style={isDark ? oneDark : oneLight}
        customStyle={{
          margin: 0,
          padding: '0.95rem 1rem',
          fontSize: '0.84rem',
          lineHeight: '1.6',
          background: 'transparent',
        }}
        wrapLongLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export function MessageBubble({
  message,
  isDark,
  isStreaming,
  showTimestamps,
  userInitials,
  onRegenerate,
  onFeedback,
}) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopyMessage = async () => {
    if (!message.content) return;
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard permission fallback
    }
  };

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex justify-end gap-3"
      >
        <div className="flex max-w-[85%] flex-col items-end sm:max-w-[75%]">
          {message.attachments && message.attachments.length > 0 && (
            <div className="mb-1.5 flex flex-wrap justify-end gap-1.5">
              {message.attachments.map((file) => (
                <span
                  key={file.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300"
                >
                  <Paperclip className="h-3 w-3" />
                  <span className="max-w-[160px] truncate">{file.name}</span>
                  <span className="text-[10px] opacity-75">{file.sizeLabel}</span>
                </span>
              ))}
            </div>
          )}

          {message.content && (
            <div className="rounded-2xl rounded-tr-sm bg-gradient-to-br from-violet-600 to-blue-600 px-4 py-3 text-sm leading-relaxed text-white shadow-sm">
              <p className="whitespace-pre-wrap break-words">{message.content}</p>
            </div>
          )}

          {showTimestamps && (
            <span className="mt-1.5 px-1 text-[11px] text-slate-400 dark:text-slate-500">
              {formatTimestamp(message.timestamp)}
            </span>
          )}
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 dark:bg-[#1E2330] text-xs font-semibold text-slate-700 dark:text-slate-200">
          {userInitials || 'U'}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      className="group flex items-start gap-3 sm:gap-3.5"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-glow-sm">
        <Sparkles className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="rounded-2xl rounded-tl-sm border border-slate-200/90 dark:border-[#242938] bg-white dark:bg-[#171B24] px-4 py-3.5 text-sm text-slate-800 dark:text-slate-100 shadow-sm sm:px-5">
          {isStreaming && !message.content ? (
            <div className="flex items-center gap-1.5 py-1.5">
              <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.3s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500" />
              <span className="ml-2 text-xs text-slate-400">Thinking…</span>
            </div>
          ) : (
            <div className="markdown-body text-sm leading-relaxed">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    const codeString = String(children).replace(/\n$/, '');
                    const isBlock = Boolean(match) || codeString.includes('\n');

                    if (isBlock) {
                      return (
                        <CodeBlock
                          language={match ? match[1] : 'text'}
                          code={codeString}
                          isDark={isDark}
                        />
                      );
                    }

                    return (
                      <code
                        className="rounded-md bg-slate-100 dark:bg-[#23293A] px-1.5 py-0.5 font-mono text-[0.82em] text-violet-700 dark:text-violet-300"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
              {isStreaming && <span className="typing-cursor" aria-hidden="true" />}
            </div>
          )}
        </div>

        {/* Action Bar */}
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopyMessage}
              disabled={!message.content}
              title="Copy message"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#1E2330] hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onRegenerate(message.id)}
              disabled={isStreaming}
              title="Regenerate response"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#1E2330] hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40 transition-colors"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isStreaming ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Regenerate</span>
            </button>

            <div className="mx-1 h-3.5 w-px bg-slate-200 dark:bg-[#242938]" />

            <button
              type="button"
              onClick={() => onFeedback(message.id, 'like')}
              title="Helpful response"
              aria-label="Like response"
              className={`inline-flex items-center justify-center rounded-lg p-1.5 transition-colors ${
                message.feedback === 'like'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#1E2330] hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onFeedback(message.id, 'dislike')}
              title="Not helpful"
              aria-label="Dislike response"
              className={`inline-flex items-center justify-center rounded-lg p-1.5 transition-colors ${
                message.feedback === 'dislike'
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                  : 'text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#1E2330] hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <ThumbsDown className="h-3.5 w-3.5" />
            </button>
          </div>

          {showTimestamps && (
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              {formatTimestamp(message.timestamp)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
