import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import ChatBox from '../components/ChatBox';
import LoginModal from '../components/LoginModal';

// Backend API
const API = axios.create({ baseURL: 'http://localhost:5000/api/chat' });

// Attach JWT token automatically
API.interceptors.request.use(config => {
  const token = localStorage.getItem('chat_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const Dashboard = () => {
  const { user, isAuthenticated } = useContext(AuthContext);

  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [modalOpen, setModalOpen] = useState(!isAuthenticated);
  const [modalTab, setModalTab] = useState('login');

  // Load sessions from backend on mount
  useEffect(() => {
    if (!isAuthenticated) {
      setModalOpen(true);
      return;
    }

    const loadSessions = async () => {
      try {
        const res = await API.get('/sessions'); // get all sessions for user
        setSessions(res.data);
        if (res.data.length > 0) setActiveSessionId(res.data[0].sessionId);
      } catch (e) {
        console.error('Error loading sessions:', e);
        setSessions([]);
      }
    };

    loadSessions();
  }, [isAuthenticated, user]);

  // Create new session
  const handleNew = async () => {
    if (!isAuthenticated) {
      setModalTab('login');
      setModalOpen(true);
      return;
    }

    const sessionId = `session_${Date.now()}`;
    try {
      const res = await API.post('/sessions', { sessionId });
      setSessions([...sessions, res.data]);
      setActiveSessionId(res.data.sessionId);
    } catch (e) {
      console.error('Failed to create session:', e);
    }
  };

  // Select session
  const handleSelect = async (id) => {
    setActiveSessionId(id);
    try {
      const res = await API.get(`/sessions/${id}`);
      const updatedSessions = sessions.map(s => s.sessionId === id ? res.data : s);
      setSessions(updatedSessions);
    } catch (e) {
      console.error('Failed to load session messages:', e);
    }
  };

  const activeSession = sessions.find(s => s.sessionId === activeSessionId);

  // Send message
  const handleSend = async (text) => {
    if (!activeSession) return;

    try {
      // Send message to Express backend
      await API.post('/sendMessage', { sessionId: activeSession.sessionId, message: text });

      // Fetch updated session from backend (includes bot reply)
      const updated = await API.get(`/sessions/${activeSession.sessionId}`);
      const updatedSessions = sessions.map(s =>
        s.sessionId === activeSession.sessionId ? updated.data : s
      );
      setSessions(updatedSessions);
    } catch (e) {
      console.error('Failed to send message:', e);
    }
  };

  if (!isAuthenticated) {
    return (
      <LoginModal
        visible={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab="login"
      />
    );
  }

  return (
    <div className="dashboard" style={{ display: 'flex', height: '100vh' }}>
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelect={handleSelect}
        onNew={handleNew}
      />
      <ChatBox
        session={activeSession}
        user={user}
        onSend={handleSend}
      />
    </div>
  );
};

export default Dashboard;