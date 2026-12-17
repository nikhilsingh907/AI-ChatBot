import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  loadConversations,
  saveConversations,
  loadActiveChatId,
  saveActiveChatId,
  loadProfile,
  saveProfile,
  loadSettings,
  saveSettings,
} from '../utils/storage';
import { generateMockResponse, deriveChatTitle } from '../utils/mockResponses';

function createId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getDateBucket(timestamp) {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const oneDay = 24 * 60 * 60 * 1000;
  const startOfYesterday = startOfToday - oneDay;
  const startOfSevenDaysAgo = startOfToday - 7 * oneDay;

  if (timestamp >= startOfToday) return 'Today';
  if (timestamp >= startOfYesterday) return 'Yesterday';
  if (timestamp >= startOfSevenDaysAgo) return 'Previous 7 Days';
  return 'Older';
}

const SPEED_CONFIG = {
  fast: { delayMs: 120, intervalMs: 18, chunkSize: 5 },
  balanced: { delayMs: 280, intervalMs: 28, chunkSize: 3 },
  thoughtful: { delayMs: 480, intervalMs: 42, chunkSize: 2 },
};

export function useChat() {
  const [conversations, setConversations] = useState(() => loadConversations());
  const [activeChatId, setActiveChatId] = useState(() => {
    const savedId = loadActiveChatId();
    const list = loadConversations();
    return list.some((c) => c.id === savedId) ? savedId : null;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState(null);
  const [profile, setProfile] = useState(() => loadProfile());
  const [settings, setSettings] = useState(() => loadSettings());

  const streamRef = useRef({
    timeoutId: null,
    intervalId: null,
    conversationId: null,
    messageId: null,
    currentContent: '',
  });
  const regenerateCountRef = useRef({});

  // Persist state changes
  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    saveActiveChatId(activeChatId);
  }, [activeChatId]);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current.timeoutId) clearTimeout(streamRef.current.timeoutId);
      if (streamRef.current.intervalId) clearInterval(streamRef.current.intervalId);
    };
  }, []);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeChatId) || null,
    [conversations, activeChatId]
  );

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt);
    if (!q) return sorted;
    return sorted.filter(
      (conv) =>
        conv.title.toLowerCase().includes(q) ||
        conv.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, searchQuery]);

  const groupedConversations = useMemo(() => {
    const buckets = {
      Today: [],
      Yesterday: [],
      'Previous 7 Days': [],
      Older: [],
    };
    for (const conv of filteredConversations) {
      const bucket = getDateBucket(conv.updatedAt || conv.createdAt);
      buckets[bucket].push(conv);
    }
    return Object.entries(buckets)
      .filter(([, items]) => items.length > 0)
      .map(([label, items]) => ({ label, items }));
  }, [filteredConversations]);

  const stopGenerating = useCallback(() => {
    const { timeoutId, intervalId, conversationId, messageId, currentContent } = streamRef.current;
    if (timeoutId) clearTimeout(timeoutId);
    if (intervalId) clearInterval(intervalId);

    streamRef.current.timeoutId = null;
    streamRef.current.intervalId = null;

    if (conversationId && messageId) {
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== conversationId) return conv;
          return {
            ...conv,
            messages: conv.messages.map((msg) =>
              msg.id === messageId
                ? {
                    ...msg,
                    content: currentContent || '*Generation stopped.*',
                  }
                : msg
            ),
          };
        })
      );
    }

    streamRef.current.conversationId = null;
    streamRef.current.messageId = null;
    streamRef.current.currentContent = '';
    setIsGenerating(false);
    setStreamingMessageId(null);
  }, []);

  const streamResponseIntoMessage = useCallback(
    (conversationId, messageId, fullText) => {
      // Stop any in-flight stream first
      if (streamRef.current.timeoutId) clearTimeout(streamRef.current.timeoutId);
      if (streamRef.current.intervalId) clearInterval(streamRef.current.intervalId);

      const speed = SPEED_CONFIG[settings.streamingSpeed] || SPEED_CONFIG.balanced;
      const tokens = fullText.split(/(\s+)/);
      let cursor = 0;

      streamRef.current = {
        timeoutId: null,
        intervalId: null,
        conversationId,
        messageId,
        currentContent: '',
      };

      setIsGenerating(true);
      setStreamingMessageId(messageId);

      streamRef.current.timeoutId = setTimeout(() => {
        streamRef.current.intervalId = setInterval(() => {
          cursor = Math.min(cursor + speed.chunkSize, tokens.length);
          const nextText = tokens.slice(0, cursor).join('');
          streamRef.current.currentContent = nextText;

          setConversations((prev) =>
            prev.map((conv) => {
              if (conv.id !== conversationId) return conv;
              return {
                ...conv,
                updatedAt: Date.now(),
                messages: conv.messages.map((msg) =>
                  msg.id === messageId ? { ...msg, content: nextText } : msg
                ),
              };
            })
          );

          if (cursor >= tokens.length) {
            clearInterval(streamRef.current.intervalId);
            streamRef.current.intervalId = null;
            streamRef.current.conversationId = null;
            streamRef.current.messageId = null;
            streamRef.current.currentContent = '';
            setIsGenerating(false);
            setStreamingMessageId(null);
          }
        }, speed.intervalMs);
      }, speed.delayMs);
    },
    [settings.streamingSpeed]
  );

  const createNewChat = useCallback(() => {
    if (isGenerating) {
      stopGenerating();
    }
    setActiveChatId(null);
  }, [isGenerating, stopGenerating]);

  const selectChat = useCallback(
    (chatId) => {
      if (isGenerating) {
        stopGenerating();
      }
      setActiveChatId(chatId);
    },
    [isGenerating, stopGenerating]
  );

  const sendMessage = useCallback(
    (rawText, attachments = []) => {
      const trimmed = (rawText || '').trim();
      if (!trimmed && attachments.length === 0) return;

      if (isGenerating) {
        stopGenerating();
      }

      const now = Date.now();
      const userMsg = {
        id: createId('msg'),
        role: 'user',
        content: trimmed,
        attachments,
        timestamp: now,
      };
      const aiMsgId = createId('msg');
      const aiMsg = {
        id: aiMsgId,
        role: 'assistant',
        content: '',
        timestamp: now + 1,
        feedback: null,
      };

      let targetConvId = activeChatId;
      const hasExisting = conversations.some((c) => c.id === activeChatId);

      if (!hasExisting) {
        targetConvId = createId('conv');
        const titleSource = trimmed || attachments[0]?.name || 'File Attachment';
        const newConv = {
          id: targetConvId,
          title: deriveChatTitle(titleSource),
          createdAt: now,
          updatedAt: now,
          messages: [userMsg, aiMsg],
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveChatId(targetConvId);
      } else {
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id !== targetConvId) return conv;
            const shouldUpdateTitle = conv.messages.length === 0;
            return {
              ...conv,
              title: shouldUpdateTitle
                ? deriveChatTitle(trimmed || attachments[0]?.name)
                : conv.title,
              updatedAt: now,
              messages: [...conv.messages, userMsg, aiMsg],
            };
          })
        );
      }

      const responseText = generateMockResponse(trimmed, attachments, 0);
      streamResponseIntoMessage(targetConvId, aiMsgId, responseText);
    },
    [activeChatId, conversations, isGenerating, stopGenerating, streamResponseIntoMessage]
  );

  const regenerateResponse = useCallback(
    (assistantMessageId) => {
      if (!activeConversation) return;
      if (isGenerating) {
        stopGenerating();
      }

      const msgIndex = activeConversation.messages.findIndex((m) => m.id === assistantMessageId);
      if (msgIndex === -1) return;

      // Find preceding user message
      let promptText = '';
      let attachments = [];
      for (let i = msgIndex - 1; i >= 0; i -= 1) {
        if (activeConversation.messages[i].role === 'user') {
          promptText = activeConversation.messages[i].content;
          attachments = activeConversation.messages[i].attachments || [];
          break;
        }
      }

      const prevCount = regenerateCountRef.current[assistantMessageId] || 0;
      const nextCount = prevCount + 1;
      regenerateCountRef.current[assistantMessageId] = nextCount;

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== activeConversation.id) return conv;
          return {
            ...conv,
            updatedAt: Date.now(),
            messages: conv.messages.map((msg) =>
              msg.id === assistantMessageId
                ? { ...msg, content: '', timestamp: Date.now(), feedback: null }
                : msg
            ),
          };
        })
      );

      const newResponse = generateMockResponse(promptText, attachments, nextCount);
      streamResponseIntoMessage(activeConversation.id, assistantMessageId, newResponse);
    },
    [activeConversation, isGenerating, stopGenerating, streamResponseIntoMessage]
  );

  const toggleFeedback = useCallback(
    (messageId, value) => {
      if (!activeChatId) return;
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== activeChatId) return conv;
          return {
            ...conv,
            messages: conv.messages.map((msg) => {
              if (msg.id !== messageId) return msg;
              return {
                ...msg,
                feedback: msg.feedback === value ? null : value,
              };
            }),
          };
        })
      );
    },
    [activeChatId]
  );

  const renameConversation = useCallback((chatId, newTitle) => {
    const cleaned = newTitle.trim();
    if (!cleaned) return;
    setConversations((prev) =>
      prev.map((conv) => (conv.id === chatId ? { ...conv, title: cleaned } : conv))
    );
  }, []);

  const deleteConversation = useCallback(
    (chatId) => {
      if (isGenerating && streamRef.current.conversationId === chatId) {
        stopGenerating();
      }
      setConversations((prev) => prev.filter((conv) => conv.id !== chatId));
      setActiveChatId((prevId) => (prevId === chatId ? null : prevId));
    },
    [isGenerating, stopGenerating]
  );

  const clearAllConversations = useCallback(() => {
    if (isGenerating) {
      stopGenerating();
    }
    setConversations([]);
    setActiveChatId(null);
  }, [isGenerating, stopGenerating]);

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      if (updates.name !== undefined) {
        const parts = updates.name.trim().split(/\s+/).filter(Boolean);
        next.initials =
          parts.length >= 2
            ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
            : (parts[0]?.slice(0, 2) || 'IC').toUpperCase();
      }
      return next;
    });
  }, []);

  const updateSettings = useCallback((updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  return {
    conversations,
    activeConversation,
    activeChatId,
    groupedConversations,
    searchQuery,
    setSearchQuery,
    isGenerating,
    streamingMessageId,
    profile,
    settings,
    createNewChat,
    selectChat,
    sendMessage,
    stopGenerating,
    regenerateResponse,
    toggleFeedback,
    renameConversation,
    deleteConversation,
    clearAllConversations,
    updateProfile,
    updateSettings,
  };
}
