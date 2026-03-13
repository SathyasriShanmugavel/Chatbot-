// src/components/ChatInput.jsx
import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { useChat } from '../contexts/ChatContext';

const ChatInput = () => {
  const [input, setInput] = useState('');
  const { sendMessage, isLoading } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="input-container">
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Form.Control
            as="textarea"
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            disabled={isLoading}
            style={{ resize: 'none' }}
          />
          <Button 
            variant="primary" 
            type="submit" 
            disabled={!input.trim() || isLoading}
          >
            {isLoading ? 'Sending...' : 'Send'}
          </Button>
        </InputGroup>
      </Form>
    </div>
  );
};

export default ChatInput;