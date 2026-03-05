import { User, Chat } from "../shared/types";

export const mockUsers: User[] = [
  { id: "1", username: "cyber_ninja", displayName: "Cyber Ninja", avatar: "https://picsum.photos/seed/1/100/100" },
  { id: "2", username: "neon_queen", displayName: "Neon Queen", avatar: "https://picsum.photos/seed/2/100/100" },
  { id: "3", username: "data_hacker", displayName: "Data Hacker", avatar: "https://picsum.photos/seed/3/100/100" },
];

export const mockChats: Chat[] = [
  { id: "c1", title: "General", type: "group" },
  { id: "c2", title: "Dev Team", type: "group" },
  { id: "c3", title: "Support", type: "direct" },
  { id: "c4", title: "Weather Bot", type: "bot" },
];

export const mockStats = {
  totalUsers: 1250,
  activeUsers: 840,
  totalMessages: 54000,
  reportsPending: 12,
};
