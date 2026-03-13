// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChatProvider } from './contexts/ChatContext';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChatProvider>
      <App />
    </ChatProvider>
  </React.StrictMode>
);