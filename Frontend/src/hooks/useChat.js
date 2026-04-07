/**
 * useChat Hook
 * Custom hook to manage chat state and operations
 */

import { useState, useRef, useEffect, useMemo } from "react";

export function useChat(initialChats) {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const activeChat = chats.find((c) => c.id === activeChatId);
  const messages = useMemo(
    () => (activeChat ? activeChat.messages : []),
    [activeChat]
  );

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  /**
   * Creates a new chat
   */
  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New conversation",
      date: "Today",
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  /**
   * Sends a message and simulates AI response
   */
  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input.trim() };
    let targetId = activeChatId;

    // Create new chat if none exist
    if (!targetId) {
      const newChat = {
        id: Date.now(),
        title:
          input.trim().slice(0, 36) + (input.trim().length > 36 ? "..." : ""),
        date: "Today",
        messages: [],
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(newChat.id);
      targetId = newChat.id;
    }

    // Add user message
    setChats((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [...c.messages, userMsg],
              title:
                c.messages.length === 0
                  ? input.trim().slice(0, 36) +
                    (input.trim().length > 36 ? "..." : "")
                  : c.title,
            }
          : c
      )
    );
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const replies = [
        "That's a fascinating question! Let me think about that deeply for you.",
        "Great thought! Here's my perspective — I think you're onto something important.",
        "Interesting angle! I love exploring ideas like this with you.",
        "You've touched on something really meaningful. Let me unpack it.",
        "That's a wonderful way to frame it! Here's what I think...",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setChats((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  { role: "assistant", content: reply },
                ],
              }
            : c
        )
      );
      setIsTyping(false);
    }, 1200);
  };

  return {
    chats,
    setChats,
    activeChatId,
    setActiveChatId,
    input,
    setInput,
    isTyping,
    messages,
    messagesEndRef,
    handleNewChat,
    handleSend,
  };
}

export default useChat;
