import { mockUsers } from "./mockData";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminUsers() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Users</h2>
      <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-xl">
        <CardContent className="p-0">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400 text-sm">
                <th className="p-4">User</th>
                <th className="p-4">Username</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4 flex items-center gap-3">
                    <img src={user.avatar} alt={user.displayName} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                    {user.displayName}
                  </td>
                  <td className="p-4 text-zinc-400">@{user.username}</td>
                  <td className="p-4">
                    <button className="text-red-400 hover:text-red-300">Ban</button>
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
