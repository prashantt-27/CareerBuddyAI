import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-text">Career Buddy AI</span>
      </div>
      <ul className="navbar-links">
        <li className={isActive('/') ? 'active' : ''} onClick={() => navigate('/')}>Home</li>
        <li className={isActive('/about') ? 'active' : ''} onClick={() => navigate('/about')}>About</li>
        <li className={isActive('/chat') ? 'active' : ''} onClick={() => navigate('/chat')}>Chatbot</li>
        <li className={isActive('/feedback') ? 'active' : ''} onClick={() => navigate('/feedback')}>Feedback</li>
      </ul>
    </nav>
  );
};

export default Navbar;
