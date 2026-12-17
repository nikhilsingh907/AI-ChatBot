import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { ChatWindow } from '../components/ChatWindow';

export function Home({ chat, themeState }) {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0B0D12]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        groupedConversations={chat.groupedConversations}
        activeChatId={chat.activeChatId}
        searchQuery={chat.searchQuery}
        onSearchChange={chat.setSearchQuery}
        onNewChat={chat.createNewChat}
        onSelectChat={chat.selectChat}
        onRenameChat={chat.renameConversation}
        onDeleteChat={chat.deleteConversation}
        isDark={themeState.isDark}
        onToggleTheme={themeState.toggleTheme}
        profile={chat.profile}
        onOpenSettings={() => navigate('/settings')}
      />

      <ChatWindow
        conversation={chat.activeConversation}
        isGenerating={chat.isGenerating}
        streamingMessageId={chat.streamingMessageId}
        isDark={themeState.isDark}
        onToggleTheme={themeState.toggleTheme}
        settings={chat.settings}
        userInitials={chat.profile.initials}
        isSidebarCollapsed={sidebarCollapsed}
        onExpandSidebar={() => setSidebarCollapsed(false)}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        onNewChat={chat.createNewChat}
        onSendMessage={chat.sendMessage}
        onStopGenerating={chat.stopGenerating}
        onRegenerate={chat.regenerateResponse}
        onFeedback={chat.toggleFeedback}
      />
    </div>
  );
}
