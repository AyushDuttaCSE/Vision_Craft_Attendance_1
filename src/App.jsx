// src/App.jsx

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom'; // It MUST be here
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './Routes'; 

function App() {
  return (
    // This Router is the single source of truth for routing.
    <Router>
      <AuthProvider>
        <main className="h-full">
          <AppRoutes />
        </main>
      </AuthProvider>
    </Router>
  );
}

export default App;