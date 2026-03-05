import { Outlet, useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Settings } from "lucide-react";
import ChatList from "./ChatList";
import { useAuth } from "../lib/AuthContext";

export default function MessengerLayout() {
  const { chatId } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useAuth();

  return (
    <div className="h-screen flex bg-zinc-950 text-zinc-100">
      {/* Sidebar - Hidden on mobile if chatId exists */}
      <div className={`w-full md:w-80 border-r border-white/10 ${chatId ? 'hidden md:block' : 'block'}`}>
        <div className="p-4 flex items-center gap-4">
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-zinc-900 border border-white/10 rounded-xl p-3 text-zinc-100 placeholder:text-zinc-600"
          />
          <Link to="/messenger/profile" className="p-2 bg-zinc-900 border border-white/10 rounded-xl">
            <img src={user?.avatar} alt="Avatar" className="w-8 h-8 rounded-full" />
          </Link>
          <Link to="/messenger/settings" className="p-2 bg-zinc-900 border border-white/10 rounded-xl text-zinc-400 hover:text-zinc-100">
            <Settings size={20} />
          </Link>
        </div>
        <ChatList searchQuery={searchQuery} />
      </div>
      {/* Main Content - Hidden on mobile if chatId does not exist */}
      <div className={`flex-1 ${chatId ? 'block' : 'hidden md:block'}`}>
        <Outlet />
      </div>
    </div>
  );
}
