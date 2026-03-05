import { motion } from "motion/react";
import { LayoutDashboard, Users, MessageSquare, ShieldAlert, Phone } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

const navItems = [
  { name: "Overview", icon: LayoutDashboard, path: "/admin" },
  { name: "Users", icon: Users, path: "/admin/users" },
  { name: "Chats", icon: MessageSquare, path: "/admin/chats" },
  { name: "Reports", icon: ShieldAlert, path: "/admin/reports" },
  { name: "Calls", icon: Phone, path: "/admin/calls" },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      <nav className="w-64 border-r border-white/10 bg-zinc-900/50 backdrop-blur-xl p-6 flex flex-col gap-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          INFINITY BOX
        </h1>
        <div className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors"
            >
              <item.icon className="w-5 h-5 text-purple-400" />
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
