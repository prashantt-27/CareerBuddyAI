// pages/Feedback.jsx
import React, { useState } from 'react';
import axios from '../api/axiosInstance';
import './FeedbackForm.css';

function Feedback() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    rating: '',
    message: ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('/feedback/', form);
      alert('Thank you for your feedback!');
      setForm({ name: '', email: '', rating: '', message: '' }); // reset
    } catch (err) {
      alert('Failed to send feedback: ' + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <div className="feedback-container">
      <form onSubmit={handleSubmit} method="POST" className="feedback-form">
        <h2>Feedback Form</h2>

        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <select
          name="rating"
          value={form.rating}
          onChange={handleChange}
          required
          style={{width: "104%"}}
        >
          <option value="">Rate Us</option>
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
          <option value="4">⭐⭐⭐⭐ Good</option>
          <option value="3">⭐⭐⭐ Average</option>
          <option value="2">⭐⭐ Poor</option>
          <option value="1">⭐ Very Bad</option>
        </select>

        <textarea
          name="message"
          placeholder="Your Feedback"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit"  style={{width: "104%"}}>Submit</button>
      </form>
    </div>
  );
}

export default Feedback;
