/**
 * Chat Summary Panel Component
 * Right sidebar showing chat summary and questions asked
 */

import { Icons } from "../icons/IconLib";

function ChatSummaryPanel({ messages, onClose }) {
  const userQuestions = messages.filter((m) => m.role === "user");

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "rgba(200,200,230,0.3)" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-indigo-500">
            <Icons.ClipboardList />
          </span>
          <span className="font-semibold text-gray-800 text-sm tracking-wide">
            Chat Summary
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-lg hover:bg-gray-100"
        >
          <Icons.Close />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* Questions Section */}
        <div>
          <p className="text-[10px] font-semibold text-indigo-500 uppercase tracking-widest mb-2">
            Questions Asked
          </p>
          {userQuestions.length === 0 ? (
            <p className="text-xs text-gray-400 italic">No messages yet.</p>
          ) : (
            <ul className="space-y-2.5">
              {userQuestions.map((q, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-indigo-100 text-indigo-500 text-[9px] flex items-center justify-center font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-xs text-gray-700 leading-relaxed">
                    {q.content}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Overview Section */}
        <div
          className="p-3 rounded-xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.06))",
            border: "1px solid rgba(99,102,241,0.1)",
          }}
        >
          <p className="text-[10px] font-semibold text-purple-500 uppercase tracking-widest mb-1.5">
            Overview
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            {userQuestions.length === 0
              ? "Start chatting to generate a summary."
              : `${messages.length} messages total · ${userQuestions.length} question${
                  userQuestions.length !== 1 ? "s" : ""
                } from you`}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChatSummaryPanel;
