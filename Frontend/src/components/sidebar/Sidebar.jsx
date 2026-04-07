/**
 * Sidebar Component
 * Left sidebar with navigation, search, and chat history
 */

import { Icons } from "../icons/IconLib";
import { groupByDate } from "../../utils/helpers";
import navItems from "../../data/navItems";

function Sidebar({
  search,
  setSearch,
  chats,
  activeChatId,
  setActiveChatId,
  setShowSummary,
}) {
  const filteredChats = chats.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );
  const grouped = groupByDate(filteredChats);

  return (
    <div
      className="flex flex-col w-60 flex-shrink-0 h-full border-r"
      style={{
        background: "rgba(255,255,255,0.82)",
        backdropFilter: "blur(18px)",
        borderColor: "rgba(200,200,230,0.3)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 pt-5 pb-3">
        <Icons.BeeBotLogo size={26} />
        <span className="font-bold text-gray-800 text-base tracking-tight">
          BeeBot
        </span>
      </div>

      {/* Search */}
      <div className="px-4 mb-3">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2">
          <span className="text-gray-400">
            <Icons.Search />
          </span>
          <input
            className="bg-transparent text-xs text-gray-600 placeholder-gray-400 outline-none w-full"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-4 mb-3 space-y-0.5">
        {navItems.map(({ iconName, label }) => {
          const IconComponent = Icons[iconName];
          return (
            <button
              key={label}
              className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              <span className="opacity-70">{IconComponent && <IconComponent />}</span>
              <span className="font-medium">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3 pb-3">
        {Object.entries(grouped).map(([date, items]) => (
          <div key={date}>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1 px-1">
              {date}
            </p>
            <div className="space-y-0.5">
              {items.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    setActiveChatId(chat.id);
                    setShowSummary(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all truncate ${
                    activeChatId === chat.id
                      ? "bg-indigo-100 text-indigo-800 font-semibold"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {chat.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* User Profile */}
      <div
        className="border-t px-4 py-3 flex items-center gap-3"
        style={{ borderColor: "rgba(200,200,230,0.3)" }}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          JM
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-800 truncate">
            Judha Mayguatya
          </p>
          <p className="text-[10px] text-gray-400 truncate">
            judha.design@gmail.com
          </p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100">
          <Icons.More />
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
