import { mockChats } from "../admin/mockData";
import { Link, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Users, MessageCircle, Megaphone, Bot } from "lucide-react";

export default function ChatList({ searchQuery }: { searchQuery: string }) {
  const { chatId } = useParams();
  
  const filteredChats = mockChats.filter(chat => 
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'group': return <Users size={16} />;
      case 'channel': return <Megaphone size={16} />;
      case 'bot': return <Bot size={16} />;
      default: return <MessageCircle size={16} />;
    }
  };

  return (
    <div className="p-4 flex flex-col gap-2">
      <h2 className="text-xl font-bold mb-4 text-zinc-100">Chats</h2>
      {filteredChats.map((chat) => (
        <Link
          key={chat.id}
          to={`/messenger/${chat.id}`}
          className={cn(
            "p-4 rounded-xl transition-all duration-200 border flex items-center gap-3",
            chatId === chat.id
              ? "bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
              : "border-transparent hover:bg-white/5 hover:border-white/10"
          )}
        >
          {getIcon(chat.type)}
          <div className="flex-1">
            <div className="font-semibold">{chat.title}</div>
            <div className="text-xs text-zinc-500 capitalize">{chat.type}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
