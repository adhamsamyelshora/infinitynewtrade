export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export const mockMessages: Record<string, Message[]> = {
  c1: [
    { id: "m1", chatId: "c1", senderId: "1", text: "Hello everyone!", timestamp: "10:00 AM" },
    { id: "m2", chatId: "c1", senderId: "2", text: "Hey! How's it going?", timestamp: "10:01 AM" },
  ],
  c2: [
    { id: "m3", chatId: "c2", senderId: "1", text: "Any updates on the project?", timestamp: "9:00 AM" },
  ],
  c3: [
    { id: "m4", chatId: "c3", senderId: "3", text: "How can I help you?", timestamp: "8:00 AM" },
  ],
};
