// components/IntroSection.jsx
import React from 'react';
import './IntroSection.css';
import { useNavigate } from 'react-router-dom';

function IntroSection() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/chat', '_blank'); // Navigate to the register page
  };

  return (
    <section className="intro-section">
      <div className="overlay">
        <div className="intro-content">
          <h1 className="intro-title">🚀 Welcome to Your AI Career Guide</h1>
          <p className="intro-subtitle">
            Explore your potential with the power of Artificial Intelligence.
          </p>
          <button className="get-started-btn" style={{width: '160px'}} onClick={handleGetStarted}>
            Explore Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
