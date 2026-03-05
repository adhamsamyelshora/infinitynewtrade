import * as React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    if (email === "admin@infinitybox.com" && password === "password") {
      navigate("/admin");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">
      <Card className="w-96 bg-zinc-900/50 border-white/10 backdrop-blur-xl p-8">
        <CardHeader>
          <CardTitle className="text-2xl text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            INFINITY BOX ADMIN
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-zinc-100"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-zinc-100"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 p-3 rounded-xl font-bold text-white hover:opacity-90 transition-opacity">
              LOGIN
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
