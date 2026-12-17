const CODE_RESPONSE = `Here is a clean, production-ready implementation using modern JavaScript and React patterns:

\`\`\`jsx
import { useState, useCallback } from 'react';

export function useAsyncAction(asyncFn) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setStatus('loading');
    setError(null);

    try {
      const result = await asyncFn(...args);
      setStatus('success');
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
      setStatus('error');
      throw err;
    }
  }, [asyncFn]);

  return {
    execute,
    isLoading: status === 'loading',
    isError: status === 'error',
    error,
  };
}
\`\`\`

### Key Highlights
- **Single-source status state**: Avoids impossible boolean combinations like \`isLoading && isError\`.
- **Stable callback**: Memoized with \`useCallback\` so child components don't re-render unnecessarily.
- **Composable**: Easy to pair with toast notifications or optimistic UI updates.

Would you like me to add retry logic or TypeScript generics to this?`;

const EXPLAIN_RESPONSE = `Let's break this concept down clearly from first principles.

### Core Intuition
At its heart, modern software architecture balances **modularity** (keeping parts independent) with **cohesion** (keeping related logic together). When those two forces align, systems become far easier to reason about and scale.

### How the Pieces Fit Together

| Layer | Responsibility | Benefit |
| :--- | :--- | :--- |
| **Presentation** | Renders UI state & captures user input | Predictable visual behavior |
| **State & Hooks** | Coordinates transitions & side effects | Reusable business logic |
| **Persistence** | Syncs snapshots to storage cleanly | Instant offline continuity |

> **Rule of thumb:** Data should flow down cleanly, while user intents bubble up through explicit actions.

If you'd like, share a specific system or scenario you have in mind and we can walk through a concrete example step by step.`;

const IDEAS_RESPONSE = `Here are **five high-potential ideas** structured by impact and execution speed:

1. **Interactive Knowledge Canvas**
   - Combine linear chat with a spatial pinboard where users drag key AI insights into living briefs.
2. **Context-Aware Code Reviewer**
   - Analyze pull request diffs for architectural drift, naming consistency, and edge-case tests before human review.
3. **Micro-Learning Daily Coach**
   - Deliver 3-minute interactive challenges tailored to what the user struggled with earlier in the week.
4. **Smart Meeting Decision Log**
   - Automatically extract owners, deadlines, and open risks from raw notes into a clean timeline.
5. **Visual Prompt Playground**
   - Let creators compare side-by-side variations with reusable templates and instant version snapshots.

### Suggested Next Step
Pick the one that solves a problem you personally experience every week—small, frequent pain points build the strongest momentum.`;

const PROBLEM_SOLVING_RESPONSE = `Let's tackle this systematically using a structured debugging & resolution framework:

### 1. Isolate the Root Cause
- Reproduce the behavior with the **smallest possible input**.
- Check boundary conditions: empty states, null values, rapid consecutive actions, and viewport breakpoints.

### 2. Verify State Transitions
\`\`\`javascript
// Guard against stale closures when updating state rapidly
setItems((prevItems) => {
  const exists = prevItems.some((item) => item.id === nextItem.id);
  return exists
    ? prevItems.map((item) => (item.id === nextItem.id ? nextItem : item))
    : [nextItem, ...prevItems];
});
\`\`\`

### 3. Validate the Fix
1. Confirm the happy path works smoothly.
2. Test edge cases (empty query, reload persistence, mobile layout).
3. Ensure zero console warnings or layout shifts.

Share the exact symptom or error you're seeing, and I'll help narrow down the exact fix!`;

const GREETING_RESPONSE = `Hello! It's great to chat with you. I'm **IntelliChat**, ready to help you:

- **Write & refactor code** with clean patterns and syntax-highlighted examples
- **Explain complex concepts** in plain, structured language
- **Brainstorm ideas** for products, writing, or architecture
- **Debug problems** step by step

What would you like to work on first?`;

export function generateMockResponse(prompt, attachments = [], variantIndex = 0) {
  const text = (prompt || '').trim().toLowerCase();

  if (attachments.length > 0) {
    const fileList = attachments
      .map((file) => `- \`${file.name}\` (${file.sizeLabel})`)
      .join('\n');

    return `I've received your attached file${attachments.length > 1 ? 's' : ''}:

${fileList}

### Simulated Analysis Summary
- **Format check:** Parsed metadata cleanly in the local workspace.
- **Suggested action:** Ask me to summarize key points, extract action items, or generate starter code based on ${attachments.length > 1 ? 'these files' : 'this file'}.

${text ? `Regarding your note (*"${prompt.trim()}"*), here's how we can proceed:\n\n1. Break the objective into clear milestones.\n2. Draft a structured solution or implementation snippet.\n3. Refine edge cases and formatting.` : 'What would you like me to focus on first?'}`;
  }

  if (/^(hi|hello|hey|greetings|good morning|good evening)\b/.test(text)) {
    return GREETING_RESPONSE;
  }

  if (
    text.includes('code') ||
    text.includes('react') ||
    text.includes('javascript') ||
    text.includes('python') ||
    text.includes('function') ||
    text.includes('component') ||
    text.includes('hook') ||
    text.includes('css') ||
    text.includes('api') ||
    text.includes('algorithm')
  ) {
    if (variantIndex % 2 === 1) {
      return `Here's an alternative approach focusing on **readability and performance**:

\`\`\`javascript
function createMemoizedCache(compute) {
  const cache = new Map();

  return (key) => {
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = compute(key);
    cache.set(key, result);
    return result;
  };
}
\`\`\`

### Why consider this alternative?
- Avoids redundant work on repeated inputs with \`O(1)\` lookup time.
- Keeps the implementation concise and easy to unit test.
- Works seamlessly across both browser and Node environments.`;
    }
    return CODE_RESPONSE;
  }

  if (
    text.includes('explain') ||
    text.includes('how does') ||
    text.includes('what is') ||
    text.includes('concept') ||
    text.includes('difference') ||
    text.includes('why')
  ) {
    return EXPLAIN_RESPONSE;
  }

  if (
    text.includes('idea') ||
    text.includes('brainstorm') ||
    text.includes('suggest') ||
    text.includes('creative') ||
    text.includes('name') ||
    text.includes('feature')
  ) {
    return IDEAS_RESPONSE;
  }

  if (
    text.includes('solve') ||
    text.includes('fix') ||
    text.includes('debug') ||
    text.includes('error') ||
    text.includes('problem') ||
    text.includes('issue') ||
    text.includes('optimize')
  ) {
    return PROBLEM_SOLVING_RESPONSE;
  }

  const fallbackVariants = [
    `Here is a clear, structured perspective on **"${prompt.trim()}"**:

### Key Takeaways
- **Clarity first:** Define the core outcome you want before optimizing details.
- **Iterative refinement:** Start with a clean baseline, validate it against real usage, and polish edge cases.
- **Practical next step:** Turn the main goal into 2–3 concrete actions you can test right away.

If you'd like to dive deeper, tell me whether you prefer a **code example**, a **step-by-step breakdown**, or **creative alternatives**.`,
    `Great question! Let's look at **"${prompt.trim()}"** from a practical angle:

1. **Core Goal** — Pinpoint the single biggest bottleneck or opportunity.
2. **Design Trade-offs** — Balance simplicity, maintainability, and speed.
3. **Action Plan** — Ship a minimal working version first, then layer in enhancements.

> *Tip:* You can use the **Regenerate** button below any response to explore a fresh variation, or ask a follow-up to narrow the focus.`,
  ];

  return fallbackVariants[variantIndex % fallbackVariants.length];
}

export function deriveChatTitle(prompt) {
  const cleaned = (prompt || '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'New Conversation';
  if (cleaned.length <= 36) return cleaned;
  return `${cleaned.slice(0, 36).trim()}…`;
}
