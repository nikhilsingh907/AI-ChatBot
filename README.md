# IntelliChat

IntelliChat is a polished, responsive AI chat interface built with React and Vite. It provides a complete frontend chat experience with animated responses, Markdown rendering, conversation management, file attachment previews, theme switching, and browser-local persistence.

> IntelliChat currently uses simulated AI responses and does not require an API key or backend. It is suitable for UI demos, prototypes, and frontend learning projects.

## Features

- Animated AI response streaming with Fast, Balanced, and Thoughtful speeds
- Markdown and GitHub-Flavored Markdown rendering
- Syntax-highlighted code blocks with copy support
- Multiple file attachment previews
- Conversation search, selection, renaming, and deletion
- New conversation and starter prompt workflows
- Stop generation and response regeneration controls
- Like/dislike feedback on assistant messages
- Dark and light themes
- Responsive desktop and mobile sidebar
- Customizable profile name and workspace label
- Configurable auto-scroll and timestamp settings
- Browser `localStorage` persistence
- Confirmed clear-all-history action
- Voice input UI preview

## Tech Stack

- React 18
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- Lucide React
- React Markdown
- Remark GFM
- React Syntax Highlighter

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/nikhilsingh907/AI-ChatBot.git
cd AI-ChatBot
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The optimized build is generated in the `dist` directory.

### Preview the Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## How It Works

IntelliChat is a frontend-only simulation:

1. The user sends a message or selects an attachment.
2. `useChat` creates or updates a conversation.
3. `generateMockResponse` returns a simulated response based on the prompt and attachments.
4. The response is split into tokens and streamed into the UI.
5. Conversations, profile details, theme, and preferences are saved in browser `localStorage`.

The mock response engine currently recognizes prompts related to greetings, code, explanations, ideas, and debugging. Attached files are displayed as metadata; their contents are not uploaded or parsed.

## Project Structure

```text
AI-ChatBot/
├── public/
├── src/
│   ├── components/
│   │   ├── ChatInput.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SuggestionCard.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── UserProfile.jsx
│   │   └── WelcomeScreen.jsx
│   ├── hooks/
│   │   ├── useChat.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Settings.jsx
│   ├── utils/
│   │   ├── mockResponses.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Configuration

### Local Storage

IntelliChat uses the following browser storage keys:

| Key | Purpose |
| --- | --- |
| `intellichat_conversations_v1` | Conversations and messages |
| `intellichat_active_chat_v1` | Active conversation ID |
| `intellichat_theme_v1` | Dark or light theme |
| `intellichat_profile_v1` | Display name and workspace label |
| `intellichat_settings_v1` | Streaming and display preferences |

Clearing these values from browser storage resets the application to its starter state.

### Theme

Tailwind's class-based dark mode is configured in `tailwind.config.js`. The default theme is dark, and the selected theme is persisted locally.

## Deployment

The included `vercel.json` configures Vite's `dist` directory as the deployment output.

To deploy on Vercel:

```bash
npm install -g vercel
vercel
```

For static hosting, deploy the contents of `dist` after running `npm run build`.

## Roadmap

- Connect to a real AI provider or API
- Parse and analyze uploaded file contents
- Implement browser speech recognition for voice input
- Add export/import for chat history
- Add automated tests
- Add user authentication and cloud sync

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes.
4. Push the branch and open a Pull Request.

## License

No license has been specified for this project yet.
