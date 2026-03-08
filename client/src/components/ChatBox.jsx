import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('chat_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const ChatBox = ({ session }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    const load = async () => {
      if (session) {
        try {
          const res = await API.get(`/chat/sessions/${session.sessionId}`);
          setMessages(res.data ? res.data.messages : []);
        } catch (e) {
          setMessages([]);
        }
      } else {
        setMessages([]);
      }
    };
    load();
  }, [session]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || !session) return;
    const userMsg = { sender: 'user', text: input, timestamp: new Date().toISOString() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      const res = await API.post('/chat/sendMessage', { sessionId: session.sessionId, message: input });
      const botText = res.data.botText;
      const botMsg = { sender: 'bot', text: botText, timestamp: new Date().toISOString() };
      const updated = [...newMessages, botMsg];
      setMessages(updated);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') send();
  };

  return (
    <div className="chatbox">
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.sender}`}>
            <span>{m.text}</span>
            <small>{new Date(m.timestamp).toLocaleTimeString()}</small>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>
      {loading && <div className="loading">Bot is typing...</div>}
      <div className="input-area">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey} />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
};

export default ChatBox;
