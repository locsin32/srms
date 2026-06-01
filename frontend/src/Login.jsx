import React, { useState } from 'react';

function Login({ onLogin }) {

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    
    if (formData.username === 'admin' && formData.password === 'admin123') {
      onLogin();
    } else {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow" style={{ width: '400px' }}>
        {/* Card header with title */}
        <div className="card-header bg-primary text-white text-center py-3">
          <h3>
            <i className="bi bi-shop me-2"></i>
            SRMS Login
          </h3>
          <small>Sales Record Management System</small>
        </div>
        
        {/* Card body with login form */}
        <div className="card-body p-4">
          {/* Show error message if login failed */}
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <i className="bi bi-exclamation-circle me-2"></i>
              {error}
              <button 
                type="button" 
                className="btn-close" 
                onClick={() => setError('')}></button>
            </div>
          )}
          
          {/* Login form */}
          <form onSubmit={handleSubmit}>
            {/* Username input */}
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                <i className="bi bi-person me-1"></i>
                Username
              </label>
              <input
                type="text"
                className="form-control"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username (admin)"
                required
                autoFocus
              />
              <div className="form-text">
                Default username: <strong>admin</strong>
              </div>
            </div>
            
            {/* Password input */}
            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                <i className="bi bi-lock me-1"></i>
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password (admin123)"
                required
              />
              <div className="form-text">
                Default password: <strong>admin123</strong>
              </div>
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-lg">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Login
              </button>
            </div>
          </form>
        </div>
        <div className="card-footer text-center py-3 bg-light">
          <small className="text-muted">
            <i className="bi bi-info-circle me-1"></i>
            Contact administrator for login credentials
          </small>
        </div>
      </div>
    </div>
  );
}


export default Login;