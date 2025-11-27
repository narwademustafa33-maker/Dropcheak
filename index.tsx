import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './src/context/AuthContext';

// Import recharts and d3 for charting functionality.
// This is a placeholder for where you would handle dependencies in a real project setup.
// For this single-file setup, assume these are available globally or will be added to the project.
import 'recharts';
import 'd3';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);