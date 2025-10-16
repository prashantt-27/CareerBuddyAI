import React, { useRef, useEffect, useState } from "react";
import aboutImg from "../assets/Chatbot.png";
import "./AboutUs.css";

export default function AboutUs() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const highlightsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div
        ref={containerRef}
        className={`about-container ${isVisible ? "visible" : ""}`}
      >
        {/* Left Column - Image */}
        <div ref={imageRef} className={`about-image ${isVisible ? "visible" : ""}`}>
          <img src={aboutImg} alt="Career Guidance" />
        </div>

        {/* Right Column - Text */}
        <div ref={textRef} className={`about-content ${isVisible ? "visible" : ""}`}>
          <h2>About Career Buddy</h2>
          <p>
            <strong>Career Buddy</strong> is your intelligent guide to exploring career opportunities with the help of AI.
          </p>
          <p>
            Our AI-powered chatbot provides personalized career recommendations, answers your questions, and assists in designing a strategic learning journey.
          </p>
          <p>
            Join thousands of learners shaping their future with our platform.
          </p>

          {/* Highlights */}
          <ul ref={highlightsRef} className={`about-highlights ${isVisible ? "visible" : ""}`}>
            <li>✔ Personalized career paths</li>
            <li>✔ AI-powered guidance</li>
            <li>✔ Learn at your own pace</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
