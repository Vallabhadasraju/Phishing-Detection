import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Success from './components/Success';

interface User {
  username: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (username: string, password: string) => {
    // Simple authentication (in a real app, this would be an API call)
    if (username && password) {
      const userData = { username };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      setShowSuccess(true);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setShowSuccess(false);
  };

  const handleProceedToDashboard = () => {
    setShowSuccess(false);
  };

  const handleBackToLogin = () => {
    handleLogout();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (showSuccess) {
    return (
      <Success
        username={user.username}
        onProceed={handleProceedToDashboard}
        onBackToLogin={handleBackToLogin}
      />
    );
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}

export default App;