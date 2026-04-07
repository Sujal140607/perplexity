/**
 * Helper Functions
 * Utility functions for sorting, filtering, and data manipulation
 */

/**
 * Groups chats by their date property
 * @param {Array} chats - Array of chat objects
 * @returns {Object} Object with dates as keys and chat arrays as values
 */
export function groupByDate(chats) {
  const groups = {};
  chats.forEach((c) => {
    if (!groups[c.date]) groups[c.date] = [];
    groups[c.date].push(c);
  });
  return groups;
}

export default {
  groupByDate,
};
