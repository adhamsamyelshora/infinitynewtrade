import { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { Settings as SettingsIcon, Bell, Lock, UserX, ChevronRight } from "lucide-react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [lastSeen, setLastSeen] = useState("contacts");
  const [blockedUsers] = useState(["cyber_ninja", "data_hacker"]);

  return (
    <div className="h-full p-6 space-y-8">
      <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-3">
        <SettingsIcon className="text-purple-500" /> Settings
      </h2>

      {/* Notifications */}
      <section className="bg-zinc-900/50 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2 mb-4">
          <Bell size={20} /> Notifications
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-zinc-400">Enable Notifications</span>
          <Switch.Root
            checked={notifications}
            onCheckedChange={setNotifications}
            className="w-12 h-6 bg-zinc-700 rounded-full relative data-[state=checked]:bg-purple-600 transition-colors"
          >
            <Switch.Thumb className="block w-4 h-4 bg-white rounded-full transition-transform translate-x-1 data-[state=checked]:translate-x-7" />
          </Switch.Root>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-zinc-900/50 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2 mb-4">
          <Lock size={20} /> Privacy
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Last Seen</span>
            <select
              value={lastSeen}
              onChange={(e) => setLastSeen(e.target.value)}
              className="bg-zinc-800 border border-white/10 rounded-lg p-2 text-zinc-100"
            >
              <option value="everybody">Everybody</option>
              <option value="contacts">Contacts</option>
              <option value="nobody">Nobody</option>
            </select>
          </div>
        </div>
      </section>

      {/* Blocked Users */}
      <section className="bg-zinc-900/50 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2 mb-4">
          <UserX size={20} /> Blocked Users
        </h3>
        <div className="space-y-2">
          {blockedUsers.map((user) => (
            <div key={user} className="flex items-center justify-between p-3 bg-zinc-800 rounded-lg">
              <span className="text-zinc-100">@{user}</span>
              <button className="text-red-400 hover:text-red-300 text-sm">Unblock</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
