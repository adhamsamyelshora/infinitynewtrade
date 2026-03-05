import * as React from "react";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { mockMessages } from "./mockMessages";
import { io, Socket } from "socket.io-client";

const socket: Socket = io();

export default function ChatDetail() {
  const { chatId } = useParams();
  const [messages, setMessages] = useState(chatId ? mockMessages[chatId] || [] : []);
  const [input, setInput] = useState("");

  useEffect(() => {
    setMessages(chatId ? mockMessages[chatId] || [] : []);
    
    if (chatId) {
      socket.emit("join chat", chatId);
    }

    socket.on("chat message", (msg) => {
      if (msg.chatId === chatId) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => {
      socket.off("chat message");
    };
  }, [chatId]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      chatId: chatId!,
      senderId: "me",
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    socket.emit("chat message", newMessage);
    setInput("");
  };

  return (
    <div className="h-full flex flex-col p-6">
      <div className="flex items-center gap-4 mb-4">
        <Link to="/messenger" className="md:hidden text-zinc-400 p-2 -ml-2">← Back</Link>
        <h2 className="text-2xl font-bold text-zinc-100">Chat {chatId}</h2>
      </div>
      <div className="flex-1 bg-zinc-900/30 border border-white/5 rounded-xl p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`p-3 rounded-xl max-w-sm ${msg.senderId === "me" ? "bg-purple-600 ml-auto" : "bg-zinc-800"}`}>
            <p>{msg.text}</p>
            <span className="text-[10px] text-zinc-400">{msg.timestamp}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-zinc-900 border border-white/10 rounded-xl p-3 text-zinc-100 placeholder:text-zinc-600"
        />
        <button onClick={handleSend} className="bg-emerald-500 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-400 transition-colors shadow-[0_0_10px_rgba(16,185,129,0.5)]">Send</button>
      </div>
    </div>
  );
}
