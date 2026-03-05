import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import http from "http";
import { Server } from "socket.io";
import db from "./src/lib/db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const io = new Server(server);
  const PORT = 3000;

  app.use(express.json());

  // WebSocket logic
  io.on("connection", (socket) => {
    console.log("a user connected");
    socket.on("join chat", (chatId) => {
      socket.join(chatId);
    });
    socket.on("chat message", (msg) => {
      io.to(msg.chatId).emit("chat message", msg);
    });
    socket.on("disconnect", () => {
      console.log("user disconnected");
    });
  });

  // API routes
  app.get("/api/search", (req, res) => {
    const { q, type } = req.query;
    if (!q) return res.json([]);
    
    if (type === 'messages') {
      const results = db.prepare(`
        SELECT m.* FROM messages m
        JOIN messages_fts fts ON m.rowid = fts.rowid
        WHERE messages_fts MATCH ?
        ORDER BY rank
      `).all(`${q}*`);
      return res.json(results);
    }

    // Mock search for others
    const results = [
      { id: "1", type: "people", name: "John Doe", avatar: "https://picsum.photos/seed/user1/100/100" },
      { id: "c1", type: "groups", name: "Project Alpha" },
      { id: "c2", type: "channels", name: "Tech News" }
    ].filter(item => item.name.toLowerCase().includes((q as string).toLowerCase()) && (!type || item.type === type));
    
    res.json(results);
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    // Mock authentication
    if (email === "user@example.com" && password === "password") {
      res.json({ 
        token: "fake-jwt-token",
        user: { id: "1", email: "user@example.com", username: "John Doe", avatar: "https://picsum.photos/seed/user1/100/100" }
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  app.post("/api/auth/register", (req, res) => {
    const { email, password } = req.body;
    // Mock registration
    res.json({ message: "User registered" });
  });

  app.put("/api/user/profile", (req, res) => {
    const { id, email, username, avatar } = req.body;
    // Mock update
    res.json({ id, email, username, avatar });
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
