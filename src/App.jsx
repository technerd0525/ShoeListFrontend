import React, { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Login from './components/Login';
import ShoeList from './components/ShoeList';
import AddShoeForm from './components/AddShoeForm';
import { getToken, setToken, removeToken } from './utils/auth';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const token = getToken();
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (token) => {
    setToken(token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    removeToken();
    setIsAuthenticated(false);
  };

  const handleShoeAdded = () => {
    // Trigger refresh of shoe list
    window.dispatchEvent(new Event('shoeAdded'));
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="container">
        {!isAuthenticated ? (
          <Login onLogin={handleLogin} apiBaseUrl={API_BASE_URL} />
        ) : (
          <>
            <header className="header">
              <h1>Shoes Management</h1>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </header>
            <AddShoeForm apiBaseUrl={API_BASE_URL} onShoeAdded={handleShoeAdded} />
            <ShoeList apiBaseUrl={API_BASE_URL} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
