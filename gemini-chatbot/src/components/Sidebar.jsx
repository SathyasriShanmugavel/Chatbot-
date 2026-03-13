// src/components/Sidebar.jsx
import React from 'react';
import { Button } from 'react-bootstrap';
import { useChat } from '../contexts/ChatContext';

const Sidebar = () => {
  const { chatHistory, currentChatId, loadChat, clearHistory, startNewChat } = useChat();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h4 className="mb-3 text-white">Gemini Chat</h4>
        <Button 
          variant="success" 
          onClick={startNewChat}
          className="w-100 mb-2"
        >
          + New Chat
        </Button>
      </div>

      <div className="chat-history">
        <h6 className="text-white-50 mb-3">Chat History</h6>
        {chatHistory.length === 0 ? (
          <p className="text-white-50">No chats yet</p>
        ) : (
          <>
            {chatHistory.map(chat => (
              <div
                key={chat.id}
                className={`chat-history-item ${currentChatId === chat.id ? 'active' : ''}`}
                onClick={() => loadChat(chat.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="fw-bold text-truncate">{chat.title}</div>
              </div>
            ))}
            
            <Button 
              variant="danger" 
              onClick={clearHistory}
              className="w-100 mt-3"
              size="sm"
            >
              Clear History
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Sidebar;