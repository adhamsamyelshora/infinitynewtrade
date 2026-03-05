# WebSocket Protocol (/ws)

The WebSocket connection is used for real-time messaging, presence, and call events.

## Connection
- **Endpoint:** `wss://api.infinitybox.com/ws`
- **Heartbeat:** Client sends `ping` every 30s. Server responds with `pong`.

## Authentication
Client must authenticate immediately after connection:
```json
{
  "type": "auth",
  "token": "<JWT>"
}
```

## Client Actions
### Subscribe to Chats
```json
{
  "type": "subscribe",
  "chat_ids": ["c1", "c2"]
}
```

### Send Message
```json
{
  "type": "message.send",
  "idempotency_key": "uuid-v4",
  "chat_id": "c1",
  "content_type": "text",
  "text_content": "Hello world",
  "reply_to_id": null
}
```

## Server Events
- `message.new`: {type:"message.new", ...}
- `message.status`: {type:"message.status", status:"delivered", message_id:"..."}
- `typing.start`: {type:"typing.start", chat_id:"...", user_id:"..."}
- `typing.stop`: {type:"typing.stop", chat_id:"...", user_id:"..."}
- `presence.update`: {type:"presence.update", user_id:"...", status:"online"}
- `call.started`: {type:"call.started", chat_id:"...", call_id:"...", call_type:"voice", room_name:"..."}
- `call.ended`: {type:"call.ended", chat_id:"...", call_id:"..."}
