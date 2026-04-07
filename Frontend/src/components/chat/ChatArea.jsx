/**
 * Chat Area Component
 * Main chat display and message input area
 */

import { Icons } from "../icons/IconLib";
import { toolButtons } from "../../data/toolButtons";

function ChatArea({
  messages,
  isTyping,
  input,
  setInput,
  onSend,
  onNewChat,
  onSummaryClick,
  showSummary,
  messagesEndRef,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="flex flex-col flex-1 min-w-0 h-full relative">
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-3 border-b flex-shrink-0"
        style={{
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(12px)",
          borderColor: "rgba(200,200,230,0.3)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
            <Icons.AIBrain size={28} />
          </div>
          <span className="text-sm font-semibold text-gray-700">iBeeBot 4o</span>
          <span className="text-gray-400">
            <Icons.ChevronDown />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onSummaryClick}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
              showSummary
                ? "bg-purple-100 text-purple-700 border-purple-200"
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <Icons.ClipboardList /> Chat Summary
          </button>
          <button
            onClick={onNewChat}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-all"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            <Icons.Plus /> New Chat
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            JM
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {messages.length === 0 && (
          <EmptyState />
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            {msg.role === "assistant" ? (
              <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden">
                <Icons.AIBrain size={32} />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                JM
              </div>
            )}
            <div
              className={`max-w-lg px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "text-white rounded-tr-sm"
                  : "bg-white text-gray-700 rounded-tl-sm shadow-sm"
              }`}
              style={
                msg.role === "user"
                  ? { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }
                  : {}
              }
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden">
              <Icons.AIBrain size={32} />
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-indigo-400 inline-block"
                  style={{ animation: `dotBounce 1.2s ${i * 0.2}s infinite` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="px-6 py-4 flex-shrink-0">
        <div
          className="rounded-2xl border p-3"
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(10px)",
            borderColor: "rgba(200,200,230,0.5)",
            boxShadow: "0 4px 24px rgba(99,102,241,0.08)",
          }}
        >
          <div className="flex items-start gap-2 mb-2">
            <span className="mt-1 text-indigo-400">
              <Icons.Sparkle />
            </span>
            <textarea
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none resize-none leading-relaxed"
              placeholder="Initiate a query or send a command to the AI..."
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div
            className="flex items-center justify-between pt-2 border-t"
            style={{ borderColor: "rgba(200,200,230,0.3)" }}
          >
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                <Icons.Paperclip />
              </button>
              {toolButtons.map(({ iconName, label }) => {
                const IconComponent = Icons[iconName];
                return (
                  <button
                    key={label}
                    className="flex items-center gap-1 text-xs text-gray-500 hover:text-indigo-600 transition-colors px-2 py-1 rounded-lg hover:bg-indigo-50"
                  >
                    <span className="opacity-70">{IconComponent && <IconComponent />}</span> {label}
                  </button>
                );
              })}
            </div>
            <button
              onClick={onSend}
              disabled={!input.trim()}
              className="w-8 h-8 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: input.trim()
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "rgba(200,200,230,0.4)",
                cursor: input.trim() ? "pointer" : "not-allowed",
              }}
            >
              <span className="text-white">
                <Icons.Send />
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dotBounce {
          0%, 80%, 100% { transform: scale(0.75); opacity: 0.4; }
          40% { transform: scale(1.2); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center select-none">
      <div style={{ filter: "drop-shadow(0 8px 28px rgba(99,102,241,0.3))" }}>
        <Icons.AIOrb size={68} />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Good Morning, Judha</h2>
        <p className="text-lg text-gray-500 mt-1">
          How Can I{" "}
          <span
            className="font-bold"
            style={{
              background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Assist You Today?
          </span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center mt-1">
        {["Write me a poem", "Explain quantum physics", "Plan my week", "Inspire me"].map(
          (chip) => (
            <button
              key={chip}
              className="text-xs px-3 py-1.5 rounded-full border text-gray-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
              style={{ borderColor: "rgba(200,200,230,0.5)" }}
            >
              {chip}
            </button>
          )
        )}
      </div>
    </div>
  );
}

export default ChatArea;
