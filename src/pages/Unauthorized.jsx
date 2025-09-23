// src/pages/Unauthorized.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-gray-50">
      <h1 className="text-5xl font-bold text-red-600 mb-4">🚫 Access Denied</h1>
      <p className="text-xl text-gray-700 mb-8">
        You do not have the necessary permissions to view this page.
      </p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Return to Login
      </Link>
    </div>
  );
};

export default Unauthorized;