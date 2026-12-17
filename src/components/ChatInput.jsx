import { useState, useRef, useEffect } from 'react';
import { ArrowUp, FileText, Mic, MicOff, Paperclip, Square, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ChatInput({ onSend, isGenerating, onStop }) {
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [input]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isGenerating) return;
    if (!input.trim() && attachments.length === 0) return;

    onSend(input, attachments);
    setInput('');
    setAttachments([]);
    setIsVoiceActive(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const mapped = files.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      type: file.type || 'file',
    }));
    setAttachments((prev) => [...prev, ...mapped]);
    e.target.value = '';
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const canSend = input.trim().length > 0 || attachments.length > 0;

  return (
    <div className="border-t border-slate-200/80 dark:border-[#1D2130] bg-[#F8FAFC]/90 dark:bg-[#0B0D12]/90 backdrop-blur-md px-3 py-3 sm:px-6 sm:py-4">
      <div className="mx-auto max-w-3xl">
        <AnimatePresence>
          {isVoiceActive && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="mb-2.5 flex items-center justify-between rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-xs text-violet-700 dark:text-violet-300"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  <span className="h-3 w-1 animate-pulse rounded-full bg-violet-500" />
                  <span className="h-4 w-1 animate-pulse rounded-full bg-indigo-500 [animation-delay:0.15s]" />
                  <span className="h-2.5 w-1 animate-pulse rounded-full bg-blue-500 [animation-delay:0.3s]" />
                  <span className="h-3.5 w-1 animate-pulse rounded-full bg-violet-500 [animation-delay:0.45s]" />
                </span>
                <span className="font-medium">
                  Voice input active (visual UI preview)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsVoiceActive(false)}
                className="rounded-md px-2 py-0.5 font-medium hover:bg-violet-500/20 transition-colors"
              >
                Stop
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <form
          onSubmit={handleSubmit}
          className="relative rounded-2xl border border-slate-200 dark:border-[#242938] bg-white dark:bg-[#171B24] shadow-sm focus-within:border-violet-500/70 focus-within:ring-2 focus-within:ring-violet-500/15 transition-all duration-200"
        >
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 border-b border-slate-100 dark:border-[#242938] px-3.5 pt-3 pb-2.5">
              {attachments.map((file) => (
                <span
                  key={file.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-[#2A3042] bg-slate-50 dark:bg-[#1E2330] px-2.5 py-1 text-xs text-slate-700 dark:text-slate-200"
                >
                  <FileText className="h-3.5 w-3.5 text-violet-500" />
                  <span className="max-w-[160px] truncate font-medium">{file.name}</span>
                  <span className="text-[11px] text-slate-400">{file.sizeLabel}</span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(file.id)}
                    aria-label={`Remove ${file.name}`}
                    className="ml-0.5 rounded p-0.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-[#2A3042] hover:text-slate-700 dark:hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex items-end gap-2 px-3 py-2.5 sm:px-3.5">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFilesSelected}
              className="hidden"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Attach files"
              aria-label="Attach files"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1E2330] hover:text-slate-800 dark:hover:text-white transition-colors"
            >
              <Paperclip className="h-4 w-4" />
            </button>

            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message IntelliChat..."
              className="max-h-[180px] flex-1 resize-none bg-transparent py-1.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
            />

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsVoiceActive((prev) => !prev)}
                title={isVoiceActive ? 'Stop voice input' : 'Voice input'}
                aria-label={isVoiceActive ? 'Stop voice input' : 'Voice input'}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200 ${
                  isVoiceActive
                    ? 'bg-violet-500/15 text-violet-600 dark:text-violet-400 ring-1 ring-violet-500/40'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1E2330] hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                {isVoiceActive ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>

              {isGenerating ? (
                <button
                  type="button"
                  onClick={onStop}
                  title="Stop generating"
                  aria-label="Stop generating"
                  className="flex h-9 items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3 text-xs font-medium text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span className="hidden sm:inline">Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!canSend}
                  title="Send message"
                  aria-label="Send message"
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200 ${
                    canSend
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-glow-sm hover:opacity-95 active:scale-95'
                      : 'bg-slate-100 dark:bg-[#1E2330] text-slate-400 dark:text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </form>

        <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
          IntelliChat simulates AI responses locally. Press{' '}
          <kbd className="rounded border border-slate-300 dark:border-[#242938] px-1 py-0.5 font-mono text-[10px]">
            Enter
          </kbd>{' '}
          to send,{' '}
          <kbd className="rounded border border-slate-300 dark:border-[#242938] px-1 py-0.5 font-mono text-[10px]">
            Shift + Enter
          </kbd>{' '}
          for a new line.
        </p>
      </div>
    </div>
  );
}
