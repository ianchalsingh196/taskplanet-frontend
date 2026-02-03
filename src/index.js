import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// This line must match the ID in index.html exactly
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);