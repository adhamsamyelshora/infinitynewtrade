export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  createdAt: string;
}

export interface Chat {
  id: string;
  title: string;
  type: 'direct' | 'group' | 'channel' | 'bot';
}
