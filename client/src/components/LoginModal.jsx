import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

const LoginModal = ({ visible, onClose, initialTab }) => {
  const [tab, setTab] = useState(initialTab || 'login');
  const [form, setForm] = useState({ username: '', password: '' });
  const { login, signup, isAuthenticated } = useContext(AuthContext);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isAuthenticated && visible) {
      onClose();
    }
  }, [isAuthenticated, visible, onClose]);

  if (!visible) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    let success;
    if (tab === 'login') {
      success = await login(form.username, form.password);
      if (!success) setError('Invalid credentials');
    } else {
      success = await signup(form.username, form.password);
      if (!success) setError('User already exists');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close" onClick={onClose}>×</button>
        <div className="tabs">
          <button onClick={() => setTab('login')} className={tab === 'login' ? 'active' : ''}>Login</button>
          <button onClick={() => setTab('signup')} className={tab === 'signup' ? 'active' : ''}>Signup</button>
        </div>
        <form onSubmit={handleSubmit}>
          <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
          <button type="submit">{tab === 'login' ? 'Login' : 'Signup'}</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
