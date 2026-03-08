import React, { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import LoginModal from './components/LoginModal';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('login');

  const openModal = (tab) => {
    setModalTab(tab);
    setModalOpen(true);
  };

  return (
    <AuthProvider>
      <Router>
        <Header onLoginClick={() => openModal('login')} onSignupClick={() => openModal('signup')} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <LoginModal visible={modalOpen} onClose={() => setModalOpen(false)} initialTab={modalTab} />
      </Router>
    </AuthProvider>
  );
}

export default App;
