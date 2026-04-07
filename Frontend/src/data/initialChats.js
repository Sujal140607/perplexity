/**
 * Initial Chats Data
 * Seed data for chat history
 */

export const initialChats = [
  {
    id: 1,
    title: "What's something you've learned...",
    date: "Tomorrow",
    messages: [
      {
        role: "user",
        content: "What's something you've learned recently?",
      },
      {
        role: "assistant",
        content:
          "I've learned that curiosity is the engine of discovery. Every question you ask opens a new door. What have you been curious about lately?",
      },
    ],
  },
  {
    id: 2,
    title: "If you could teleport anywhere...",
    date: "Tomorrow",
    messages: [
      {
        role: "user",
        content: "If you could teleport anywhere, where would you go?",
      },
      {
        role: "assistant",
        content:
          "I'd teleport to the top of Mount Fuji at sunrise — peaceful, surreal, and breathtaking. Where would you go?",
      },
    ],
  },
  {
    id: 3,
    title: "What's one goal you want to ac...",
    date: "Tomorrow",
    messages: [
      {
        role: "user",
        content: "What's one goal you want to achieve this year?",
      },
      {
        role: "assistant",
        content:
          "Learning a new skill that challenges the way I think. Growth happens at the edges of comfort. What's your goal?",
      },
    ],
  },
  {
    id: 4,
    title: "Ask me anything weird or rand...",
    date: "7 Days Ago",
    messages: [
      {
        role: "user",
        content: "Ask me anything weird or random!",
      },
      {
        role: "assistant",
        content:
          "Okay! If your life were a movie genre, what would it be right now — action, drama, comedy, or something else entirely?",
      },
    ],
  },
  {
    id: 5,
    title: "How are you feeling today, real...",
    date: "7 Days Ago",
    messages: [
      {
        role: "user",
        content: "How are you feeling today, really?",
      },
      {
        role: "assistant",
        content:
          "Energized and curious — every conversation is a new adventure. How about you? Be honest!",
      },
    ],
  },
  {
    id: 6,
    title: "What's one habit you wish you...",
    date: "7 Days Ago",
    messages: [
      {
        role: "user",
        content: "What's one habit you wish you had?",
      },
      {
        role: "assistant",
        content:
          "Journaling every morning. Clarity on paper is a superpower. What habit would you love to build?",
      },
    ],
  },
];

export default initialChats;
