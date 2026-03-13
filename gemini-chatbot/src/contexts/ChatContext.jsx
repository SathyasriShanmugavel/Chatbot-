// src/contexts/ChatContext.jsx
import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';
import config from '../config';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (content) => {
    // Check if API key exists
    if (!config.GEMINI_API_KEY) {
      const errorMessage = {
        id: Date.now() + 1,
        content: '❌ API Key is missing!\n\nPlease add your API key to .env file:\nVITE_GEMINI_API_KEY=your_key_here',
        sender: 'bot',
        timestamp: new Date().toISOString(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
      return;
    }

    const userMessage = {
      id: Date.now(),
      content,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        `${config.GEMINI_API_URL}?key=${config.GEMINI_API_KEY}`,
        {
          contents: [{
            parts: [{ text: content }]
          }]
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.candidates && response.data.candidates[0]?.content?.parts[0]?.text) {
        const botResponse = response.data.candidates[0].content.parts[0].text;
        
        const botMessage = {
          id: Date.now() + 1,
          content: botResponse,
          sender: 'bot',
          timestamp: new Date().toISOString()
        };

        const updatedMessages = [...messages, userMessage, botMessage];
        setMessages(updatedMessages);
        
        // Save to chat history
        if (!currentChatId) {
          const newChatId = Date.now();
          setCurrentChatId(newChatId);
          setChatHistory(prev => [...prev, {
            id: newChatId,
            title: content.substring(0, 30) + (content.length > 30 ? '...' : ''),
            messages: updatedMessages
          }]);
        } else {
          setChatHistory(prev => prev.map(chat => 
            chat.id === currentChatId 
              ? { ...chat, messages: updatedMessages }
              : chat
          ));
        }
      }
    } catch (error) {
      console.error('Error:', error);
      
      let errorMessage = 'Sorry, I encountered an error. ';
      
      if (error.response) {
        if (error.response.status === 403 || error.response.status === 401) {
          errorMessage = '❌ Invalid API key. Please check your .env file.';
        } else if (error.response.status === 404) {
          errorMessage = '❌ Wrong model name. Using gemini-1.5-flash - this should work!';
        } else if (error.response.data?.error?.message) {
          errorMessage = `❌ ${error.response.data.error.message}`;
        }
      } else {
        errorMessage = '❌ Network error. Check your connection.';
      }
      
      const errorBotMessage = {
        id: Date.now() + 1,
        content: errorMessage,
        sender: 'bot',
        timestamp: new Date().toISOString(),
        isError: true
      };
      
      setMessages(prev => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadChat = (chatId) => {
    const chat = chatHistory.find(c => c.id === chatId);
    if (chat) {
      setMessages(chat.messages);
      setCurrentChatId(chatId);
    }
  };

  const clearHistory = () => {
    setChatHistory([]);
    setMessages([]);
    setCurrentChatId(null);
  };

  const startNewChat = () => {
    setMessages([]);
    setCurrentChatId(null);
  };

  const value = {
    messages,
    chatHistory,
    isLoading,
    error,
    currentChatId,
    sendMessage,
    loadChat,
    clearHistory,
    startNewChat
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};