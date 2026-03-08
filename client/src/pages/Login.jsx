import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const useAuthForm = (mode) => {
  const { login, signup } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState(mode === 'signup' ? { username: '', password: '', name: '', email: '' } : { username: '', password: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    let success;
    if (mode === 'login') success = await login(form.username, form.password);
    else success = await signup(form.username, form.password, form.name, form.email);
    if (success) navigate('/dashboard');
    else setError(mode === 'login' ? 'Invalid credentials' : 'User or email exists');
  };

  return { form, error, handleChange, handleSubmit };
};

export const Login = () => {
  const { form, error, handleChange, handleSubmit } = useAuthForm('login');
  return (
    <div className="auth-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export const Signup = () => {
  const { form, error, handleChange, handleSubmit } = useAuthForm('signup');
  return (
    <div className="auth-page">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <button type="submit">Signup</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};
