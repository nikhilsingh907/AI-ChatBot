import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { useChat } from './hooks/useChat';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const chat = useChat();
  const themeState = useTheme();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home chat={chat} themeState={themeState} />} />
        <Route
          path="/settings"
          element={<Settings chat={chat} themeState={themeState} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
