/**
 * BeeChat Page
 * Main page component combining all sections
 */

import { useState } from "react";
import Sidebar from "../components/sidebar/Sidebar";
import ChatArea from "../components/chat/ChatArea";
import ChatSummaryPanel from "../components/summary/ChatSummaryPanel";
import { useChat } from "../hooks/useChat";
import { initialChats } from "../data/initialChats";

export default function BeeChatPage() {
  const [search, setSearch] = useState("");
  const [showSummary, setShowSummary] = useState(false);

  const {
    chats,
    activeChatId,
    setActiveChatId,
    input,
    setInput,
    isTyping,
    messages,
    messagesEndRef,
    handleNewChat,
    handleSend,
  } = useChat(initialChats);

  return (
    <div
      className="flex h-screen w-full overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #f0f2ff 0%, #faf8ff 60%, #f3f0ff 100%)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Left Sidebar */}
      <Sidebar
        search={search}
        setSearch={setSearch}
        chats={chats}
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
        setShowSummary={setShowSummary}
      />

      {/* Main Chat Area */}
      <ChatArea
        messages={messages}
        isTyping={isTyping}
        input={input}
        setInput={setInput}
        onSend={handleSend}
        onNewChat={handleNewChat}
        onSummaryClick={() => setShowSummary((s) => !s)}
        showSummary={showSummary}
        messagesEndRef={messagesEndRef}
      />

      {/* Right Summary Sidebar */}
      {showSummary && (
        <div
          className="flex flex-col w-64 flex-shrink-0 h-full border-l"
          style={{
            background: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(18px)",
            borderColor: "rgba(200,200,230,0.3)",
          }}
        >
          <ChatSummaryPanel
            messages={messages}
            onClose={() => setShowSummary(false)}
          />
        </div>
      )}

      {/* Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
      `}</style>
    </div>
  );
}
