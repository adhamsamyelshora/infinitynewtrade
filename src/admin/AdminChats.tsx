import { Card, CardContent } from "@/components/ui/card";
import { mockChats } from "./mockData";

export default function AdminChats() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Chats & Channels</h2>
      <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-xl">
        <CardContent className="p-0">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400 text-sm">
                <th className="p-4">Title</th>
                <th className="p-4">Type</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockChats.map((chat) => (
                <tr key={chat.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">{chat.title}</td>
                  <td className="p-4 capitalize text-zinc-400">{chat.type}</td>
                  <td className="p-4">
                    <button className="text-purple-400 hover:text-purple-300">Inspect</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
