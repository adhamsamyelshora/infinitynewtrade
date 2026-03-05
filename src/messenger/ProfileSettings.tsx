import { useState } from "react";
import { useAuth } from "../lib/AuthContext";

export default function ProfileSettings() {
  const { user, updateUser } = useAuth();
  const [username, setUsername] = useState(user?.username || "");

  const handleUpdate = async () => {
    if (!user) return;
    const response = await fetch("/api/user/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...user, username }),
    });
    if (response.ok) {
      const updatedUser = await response.json();
      updateUser(updatedUser);
      alert("Profile updated");
    } else {
      alert("Failed to update profile");
    }
  };

  return (
    <div className="p-6 bg-zinc-950 text-zinc-100 h-screen">
      <h2 className="text-2xl font-bold mb-6">Profile & Settings</h2>
      <div className="p-6 bg-zinc-900 rounded-xl border border-white/10 max-w-md">
        <img src={user?.avatar} alt="Avatar" className="w-20 h-20 rounded-full mb-4" />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full bg-zinc-800 border border-white/10 rounded-xl p-3 mb-4"
        />
        <button onClick={handleUpdate} className="bg-emerald-500 p-3 rounded-xl font-semibold w-full">Update Profile</button>
      </div>
    </div>
  );
}
