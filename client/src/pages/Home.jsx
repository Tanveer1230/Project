import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginModal from '../components/LoginModal';
import { AuthContext } from '../context/AuthContext';
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('login');

  const start = () => {
    if (isAuthenticated) {
      navigate('/dashboard'); // go to dashboard if logged in
    } else {
      setModalTab('login');   // else open login modal
      setModalOpen(true);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to College AI Assistant</h1>
        <p>Your intelligent companion for studies, research, and college life!</p>
        <button onClick={start}>Start Chat</button>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="feature-list">
          <div className="feature">
            <h3>AI-Powered Chat</h3>
            <p>Get instant answers to your academic questions anytime.</p>
          </div>
          <div className="feature">
            <h3>Study Assistance</h3>
            <p>Organize notes, summaries, and exam prep efficiently.</p>
          </div>
          <div className="feature">
            <h3>Research Help</h3>
            <p>Find references, explanations, and project suggestions.</p>
          </div>
        </div>
      </section>

      <section className="about">
        <h2>About Us</h2>
        <p>
          College AI Assistant helps students study smarter, manage tasks, and improve learning with AI support.
        </p>
      </section>

      <LoginModal
        visible={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalTab}
      />
    </div>
  );
};

export default Home;