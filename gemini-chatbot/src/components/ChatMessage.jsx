// src/components/ChatMessage.jsx
import React from 'react';

const ChatMessage = ({ message }) => {
  const formatTime = () => {
    const date = new Date(message.timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className={`message-wrapper ${message.sender}`}>
      <div className={`message-bubble ${message.isError ? 'bg-danger text-white' : ''}`}>
        <div className="message-content" style={{ whiteSpace: 'pre-wrap' }}>
          {message.content}
        </div>
        <div className="message-time">
          {formatTime()}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;