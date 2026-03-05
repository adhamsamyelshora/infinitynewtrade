import db from '../src/lib/db.js';

const bootstrap = () => {
  const insertUser = db.prepare('INSERT OR IGNORE INTO users (id, username, display_name, avatar) VALUES (?, ?, ?, ?)');
  insertUser.run('1', 'john_doe', 'John Doe', 'https://picsum.photos/seed/user1/100/100');
  insertUser.run('2', 'jane_smith', 'Jane Smith', 'https://picsum.photos/seed/user2/100/100');

  const insertChat = db.prepare('INSERT OR IGNORE INTO chats (id, type, name) VALUES (?, ?, ?)');
  insertChat.run('c1', 'direct', 'John Doe & Jane Smith');

  const insertMessage = db.prepare('INSERT OR IGNORE INTO messages (id, chat_id, sender_id, text, timestamp) VALUES (?, ?, ?, ?, ?)');
  insertMessage.run('m1', 'c1', '1', 'Hello Jane!', '10:00 AM');
  insertMessage.run('m2', 'c1', '2', 'Hi John!', '10:01 AM');

  console.log('Database bootstrapped successfully');
};

bootstrap();
