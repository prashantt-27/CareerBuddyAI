// components/ChatbotSection.jsx
import React, { useState } from 'react';
import axios from '../api/axiosInstance';
import './ChatbotSection.css';

function ChatbotSection() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('chat/', {
        question: input,
      });

      const reply = response.data.answer;
      setMessages([...newMessages, { sender: 'bot', text: reply }]);
    } catch (error) {
      setMessages([
        ...newMessages,
        { sender: 'bot', text: '❌ Could not connect to the server.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="chatbot-container" style={{width: '100vh'}}>
      <h2 className="chatbot-title">🎓 Career Guidance Chatbot</h2>

      <div className="chat-window">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.sender === 'user' ? 'user-message' : 'bot-message'}
          >
            <p className="message" style={{ color: 'black', whiteSpace: 'pre-wrap' }}>
              <strong>{msg.sender === 'user' ? 'You' : 'AI'}:</strong> {msg.text}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          placeholder="Ask your career question..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          className="chat-input"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="send-button"
          style={{width: '20%', margin: ' auto'}}
        >
          {loading ? 'Thinking...' : 'Send'}
        </button>
      </div>
    </div>
  );
}

export default ChatbotSection;
