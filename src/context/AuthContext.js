import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Auth Provider component
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check if user is logged in on component mount
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setIsAuthenticated(true);
    }
  }, []);

  // Login function
  const login = (email, password) => {
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  // Register function
  const register = (name, email, password) => {
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'User already exists with this email' };
    }

    // Create new user
    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    
    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: 'Registration successful' };
  };

  // Logout function
  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  // Update user profile
  const updateProfile = (updatedData) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
      // Check if data actually changed
      const hasChanges = 
        updatedData.name !== currentUser.name || 
        updatedData.email !== currentUser.email;
      
      if (!hasChanges) {
        return { success: false, message: 'No changes detected' };
      }
      
      // Check if email is already taken by another user
      const emailExists = users.find(u => u.email === updatedData.email && u.id !== currentUser.id);
      if (emailExists) {
        return { success: false, message: 'Email already exists' };
      }
      
      // Update user in users array
      users[userIndex] = { ...users[userIndex], ...updatedData };
      localStorage.setItem('users', JSON.stringify(users));
      
      // Update current user
      const updatedUser = users[userIndex];
      setCurrentUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      return { success: true, message: 'Profile updated successfully' };
    }
    
    return { success: false, message: 'Failed to update profile' };
  };

  const value = useMemo(() => ({
    isAuthenticated,
    currentUser,
    login,
    register,
    logout,
    updateProfile
  }), [isAuthenticated, currentUser?.id, currentUser?.name, currentUser?.email]); // More stable dependencies

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}