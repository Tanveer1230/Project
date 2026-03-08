# Backend for College AI Chatbot

Express API providing authentication and session storage using MongoDB.

## Setup

```bash
cd backend
npm install
# create a .env if you want to override defaults:
# MONGO_URI=mongodb://localhost:27017/college_chatbot
# JWT_SECRET=your_secret
npm run dev
```

API endpoints are under `/api`:

- POST `/api/auth/signup`  {username,password}
- POST `/api/auth/login`   {username,password}
- GET  `/api/chat/sessions`           (requires Bearer token)
- POST `/api/chat/sessions`           {sessionId}
- GET  `/api/chat/sessions/:sessionId`
- POST `/api/chat/sessions/:sessionId/messages` {sender,text,timestamp}

CORS is enabled for all origins; the React front end runs on http://localhost:3000 by default.
