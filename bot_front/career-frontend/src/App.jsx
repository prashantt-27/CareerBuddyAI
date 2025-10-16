// App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import IntroSection from './components/IntroSection';
import AboutUs from './components/AboutUs';
import FeaturesSection from './components/FeaturesSection';
import ChatbotSection from './components/ChatbotSection';
import Footer from './components/Footer';
import Register from './pages/Register';
import Login from './pages/Login';
import FeedbackForm from './components/FeedbackForm';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleUserLogin = (userData) => {
    setUser({
      name: userData.name,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(
        userData.name
      )}`
    });
  };

  const handleRestart = () => {
    setUser(null);
  };

  return (
    <Router>
      <Navbar user={user} />
      <Routes>
        {/* Home Page Flow */}
        <Route
          path="/"
          element={
            <>
              <IntroSection />
              <AboutUs /> {/* Animated when scrolled into view */}
              <FeaturesSection /> {/* Why Choose Us */}
              {user && <ChatbotSection user={user} />}
              <Footer />
            </>
          }
        />

        {/* Auth Pages */}
        <Route
          path="/register"
          element={<Register onRegister={handleUserLogin} />}
        />
        <Route path="/login" element={<Login onLogin={handleUserLogin} />} />

        {/* Direct Chat Page */}
        <Route
          path="/chat"
          element={
            <ChatbotSection
              userName={user?.name || 'Guest'}
              avatar={
                user?.avatar ||
                'https://api.dicebear.com/7.x/bottts/svg?seed=Guest'
              }
              onRestart={handleRestart}
            />
          }
        />

        {/* Other Pages */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/feedback" element={<FeedbackForm />} />
      </Routes>
    </Router>
  );
}

export default App;
