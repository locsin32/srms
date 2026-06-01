// ============================================
// Main Application Component
// This file sets up routing and navigation
// ============================================

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, Navigate } from 'react-router-dom';
import Reports from './Reports';
import Customers from './Customers';
import Products from './Products';
import Sales from './Sales';
import Login from './Login';

// ============================================
// Navigation Bar Component
// Contains the main navigation menu
// ============================================
function Navbar({ onLogout }) {
  // Handle logout button click
  const handleLogout = () => {
    // Show confirmation message
    if (window.confirm('Are you sure you want to logout?')) {
      // Call the onLogout function passed from App component
      onLogout();
      // Show success message
      alert('You have been logged out successfully!');
      // Navigate to login page
      window.location.href = '/login';
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        {/* Application logo/title */}
        <Link className="navbar-brand" to="/">
          <i className="bi bi-shop me-2"></i>
          SRMS
        </Link>
        
        {/* Mobile menu toggle button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        {/* Navigation links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {/* NavLink automatically adds 'active' class to current page */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/customers">
                <i className="bi bi-people me-1"></i>
                Customers
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                <i className="bi bi-box-seam me-1"></i>
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/sales">
                <i className="bi bi-cart me-1"></i>
                Sales
              </NavLink>
            </li>
            {/* Logout button with separator */}
            <li className="nav-item">
              <span className="nav-link text-white-50">|</span>
            </li>
            <li className="nav-item">
              <button 
                className="nav-link btn-link" 
                onClick={handleLogout}
                style={{ background: 'none', border: 'none', color: '#ffc107' }}
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// Footer Component
// Displays at the bottom of every page
// ============================================
function Footer() {
  return (
    <footer className="footer mt-auto py-3 bg-light">
      <div className="container text-center">
        <span className="text-muted">
          © 2024 Sales Record Management System (SRMS)
        </span>
      </div>
    </footer>
  );
}

// ============================================
// Protected Route Component
// Wraps routes that require authentication
// Redirects to login if user is not authenticated
// ============================================
function ProtectedRoute({ children }) {
  // Check if user is logged in (stored in localStorage)
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  // If not logged in, redirect to login page
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  
  // If logged in, render the protected component
  return children;
}

// ============================================
// Main App Component
// Sets up routing and layout structure
// ============================================
function App() {
  // State to track if user is logged in
  // Initialize from localStorage if available
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  // Handle login - called when user successfully logs in
  const handleLogin = () => {
    // Set logged in state
    setIsLoggedIn(true);
    // Store login status in localStorage for persistence
    localStorage.setItem('isLoggedIn', 'true');
  };

  // Handle logout - called when user logs out
  const handleLogout = () => {
    // Set logged out state
    setIsLoggedIn(false);
    // Remove login status from localStorage
    localStorage.removeItem('isLoggedIn');
  };

  // If not logged in, show login page
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // If logged in, show main application
  return (
    // Router enables navigation between pages
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Navigation bar at the top */}
        <Navbar onLogout={handleLogout} />
        
        {/* Main content area */}
        <main className="flex-grow-1">
          <div className="container">
            {/* Routes define which component renders for each URL path */}
            <Routes>
              {/* Home/Dashboard route (protected) */}
              <Route path="/" element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              } />
              
              {/* Customers management route (protected) */}
              <Route path="/customers" element={
                <ProtectedRoute>
                  <Customers />
                </ProtectedRoute>
              } />
              
              {/* Products management route (protected) */}
              <Route path="/products" element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              } />
              
              {/* Sales management route (protected) */}
              <Route path="/sales" element={
                <ProtectedRoute>
                  <Sales />
                </ProtectedRoute>
              } />
              
              {/* Login route */}
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
            </Routes>
          </div>
        </main>
        
        {/* Footer at the bottom */}
        <Footer />
      </div>
    </Router>
  );
}

// Export the App component so it can be used in main.jsx
export default App;