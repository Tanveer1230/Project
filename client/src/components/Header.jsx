import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = ({ onLoginClick, onSignupClick }) => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="logo"><Link to="/">College AI Assistant</Link></div>
      <nav>
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={onLoginClick}>Login</button>
            <button onClick={onSignupClick}>Signup</button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
