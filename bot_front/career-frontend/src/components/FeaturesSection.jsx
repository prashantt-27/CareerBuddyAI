import React, { useEffect, useRef, useState } from "react";
import "./FeaturesSection.css";

// Import images from assets
import performanceImg from "../assets/performance.webp";
import secureImg from "../assets/secure.jpg";
import userFriendlyImg from "../assets/user-friendly.jpg";
import smartAiImg from "../assets/smart-ai.png";

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`features-section ${isVisible ? "animate" : ""}`}
    >
      <h2 className="section-title">Why Choose Us</h2>
      <div className="features-grid">
        
        <div className="feature-card">
          <img src={performanceImg} alt="Fast Performance" className="feature-img" />
          <h3>Fast Performance</h3>
          <p>Our AI chatbot responds instantly with accurate answers.</p>
        </div>

        <div className="feature-card">
          <img src={secureImg} alt="Secure & Private" className="feature-img" />
          <h3>Secure & Private</h3>
          <p>Your data is fully encrypted and stored securely.</p>
        </div>

        <div className="feature-card">
          <img src={userFriendlyImg} alt="User Friendly" className="feature-img" />
          <h3>User Friendly</h3>
          <p>Clean and modern UI for an effortless experience.</p>
        </div>

        <div className="feature-card">
          <img src={smartAiImg} alt="Smart AI" className="feature-img" />
          <h3>Smart AI</h3>
          <p>Powered by the latest AI models for better results.</p>
        </div>
        
      </div>
    </section>
  );
};

export default FeaturesSection;
