// ============================================
// Main Entry Point for React Application
// This file initializes and renders the React app
// ============================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Find the root element in HTML where React will mount
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the main App component
// StrictMode helps identify potential problems in development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);