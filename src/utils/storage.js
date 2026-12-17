const STORAGE_KEYS = {
  CONVERSATIONS: 'intellichat_conversations_v1',
  ACTIVE_CHAT_ID: 'intellichat_active_chat_v1',
  THEME: 'intellichat_theme_v1',
  PROFILE: 'intellichat_profile_v1',
  SETTINGS: 'intellichat_settings_v1',
};

const DEFAULT_PROFILE = {
  name: 'Alex Morgan',
  role: 'Pro Workspace',
  initials: 'AM',
};

const DEFAULT_SETTINGS = {
  streamingSpeed: 'balanced', // 'fast' | 'balanced' | 'thoughtful'
  autoScroll: true,
  showTimestamps: true,
};

function createStarterConversations() {
  const now = Date.now();
  const hour = 3600 * 1000;
  const day = 24 * hour;

  return [
    {
      id: 'conv-starter-today',
      title: 'React Custom Hook Pattern',
      createdAt: now - 2 * hour,
      updatedAt: now - 2 * hour,
      messages: [
        {
          id: 'msg-s1-u',
          role: 'user',
          content: 'Show me a clean debounced search hook in React.',
          timestamp: now - 2 * hour,
          attachments: [],
        },
        {
          id: 'msg-s1-a',
          role: 'assistant',
          content: `Here is a lightweight, reusable \`useDebounce\` hook that prevents excessive renders or API calls while typing:

\`\`\`jsx
import { useEffect, useState } from 'react';

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
\`\`\`

### Why this works well
- **Automatic cleanup**: Clears pending timers whenever \`value\` or \`delay\` changes.
- **Zero dependencies**: Uses only built-in React hooks.
- **Predictable**: Ideal for search inputs, filters, and form validation.`,
          timestamp: now - 2 * hour + 15000,
          feedback: null,
        },
      ],
    },
    {
      id: 'conv-starter-yesterday',
      title: 'Explain Transformer Attention',
      createdAt: now - 1 * day - 3 * hour,
      updatedAt: now - 1 * day - 3 * hour,
      messages: [
        {
          id: 'msg-s2-u',
          role: 'user',
          content: 'Explain self-attention in transformers simply.',
          timestamp: now - 1 * day - 3 * hour,
          attachments: [],
        },
        {
          id: 'msg-s2-a',
          role: 'assistant',
          content: `Think of **self-attention** as a smart spotlight that helps every word in a sentence look at all the other words to understand context.

For example, in *"The trophy didn't fit in the suitcase because **it** was too big"*, self-attention helps the model link **"it"** strongly to **"trophy"**.

| Component | Intuitive Role | Analogy |
| :--- | :--- | :--- |
| **Query (Q)** | What am I looking for? | Search terms |
| **Key (K)** | What do I represent? | Index labels |
| **Value (V)** | What info do I carry? | Actual content |

Each token compares its **Query** against every token's **Key**, computes attention weights, and blends the **Values** accordingly.`,
          timestamp: now - 1 * day - 3 * hour + 12000,
          feedback: 'like',
        },
      ],
    },
    {
      id: 'conv-starter-week',
      title: 'SaaS Launch Checklist Ideas',
      createdAt: now - 4 * day,
      updatedAt: now - 4 * day,
      messages: [
        {
          id: 'msg-s3-u',
          role: 'user',
          content: 'Give me 3 high-impact onboarding ideas for an AI productivity app.',
          timestamp: now - 4 * day,
          attachments: [],
        },
        {
          id: 'msg-s3-a',
          role: 'assistant',
          content: `Here are three high-leverage onboarding ideas designed to get users to their **first "aha!" moment** under 30 seconds:

1. **Zero-Blank-State Prompt Starters** — Offer 3–4 clickable domain cards so users experience great output with one click instead of staring at an empty cursor.
2. **Interactive Sample Workspace** — Seed a realistic example thread they can inspect, edit, or regenerate immediately.
3. **Progressive Feature Disclosure** — Keep advanced controls tucked cleanly into settings while surfacing core actions (copy, regenerate, theme switch) naturally in context.`,
          timestamp: now - 4 * day + 10000,
          feedback: null,
        },
      ],
    },
  ];
}

export function loadConversations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
    if (raw === null) {
      const starter = createStarterConversations();
      localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(starter));
      return starter;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveConversations(conversations) {
  try {
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  } catch (err) {
    console.error('Failed to save conversations:', err);
  }
}

export function loadActiveChatId() {
  try {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_CHAT_ID) || null;
  } catch {
    return null;
  }
}

export function saveActiveChatId(id) {
  try {
    if (id) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_CHAT_ID, id);
    } else {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_CHAT_ID);
    }
  } catch (err) {
    console.error('Failed to save active chat id:', err);
  }
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (err) {
    console.error('Failed to save theme:', err);
  }
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch (err) {
    console.error('Failed to save profile:', err);
  }
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (err) {
    console.error('Failed to save settings:', err);
  }
}
