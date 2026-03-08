import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });
const TOKEN_KEY = 'chat_token';

API.interceptors.request.use(config => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser({ username: payload.username, name: payload.name, email: payload.email, token });
    }
  }, []);

  const login = async (username, password) => {
    try {
      const res = await API.post('/auth/login', { username, password });
      localStorage.setItem(TOKEN_KEY, res.data.token);
      setUser({ username: res.data.username, name: res.data.name, email: res.data.email });
      return true;
    } catch (e) {
      return false;
    }
  };

  const signup = async (username, password, name, email) => {
    try {
      const res = await API.post('/auth/signup', { username, password, name, email });
      localStorage.setItem(TOKEN_KEY, res.data.token);
      setUser({ username: res.data.username, name: res.data.name, email: res.data.email });
      return true;
    } catch (e) {
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
