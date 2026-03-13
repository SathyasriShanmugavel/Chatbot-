// src/App.jsx
import React, { useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useChat } from './contexts/ChatContext';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/custom.css';

function App() {
  const { messages, isLoading } = useChat();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Container fluid className="p-0 vh-100 overflow-hidden">
      <Row className="g-0 h-100">
        <Col md={3} className="d-none d-md-block h-100">
          <Sidebar />
        </Col>
        
        <Col md={9} className="chat-container h-100">
          <div className="messages-container">
            {messages.length === 0 ? (
              <div className="text-center text-muted mt-5">
                <h4>Welcome to Gemini Chatbot! 🤖</h4>
                <p>Type a message to start chatting.</p>
              </div>
            ) : (
              messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))
            )}
            
            {isLoading && (
              <div className="message-wrapper bot">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <ChatInput />
        </Col>
      </Row>
    </Container>
  );
}

export default App;