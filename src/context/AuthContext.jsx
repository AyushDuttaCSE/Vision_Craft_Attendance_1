import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {
    // This effect runs when the app loads to keep the user logged in
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      // Set the default auth header for all subsequent API requests
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      if (response.data && response.data.token && response.data.user) {
        const { token, user } = response.data;

        // Store user data and token
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        // Set the auth header for future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Update state
        setToken(token);
        setUser(user);

        // --- UPDATED: Corrected redirection logic ---
        if (user.role === 'faculty') {
          navigate('/faculty-class-management'); // Correct path
        } else if (user.role === 'student') {
          navigate('/student-dashboard');
        } else if (user.role === 'admin') {
          navigate('/admin-user-management'); // Added admin path
        } else {
          navigate('/'); // Fallback
        }
      } else {
        // Handle cases where the server response is malformed
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Login failed in AuthContext:', error);
      // --- IMPORTANT: Re-throw the error ---
      // This allows the LoginForm to catch the error and stop the loading spinner.
      throw error; 
    }
  };

  const logout = () => {
    // Clear user data from storage and state
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    
    // Remove the auth header
    delete api.defaults.headers.common['Authorization'];
    
    // Redirect to the main login page
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily use the auth context
export const useAuth = () => {
  return useContext(AuthContext);
};