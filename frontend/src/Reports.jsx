// ============================================
// Reports/Dashboard Component
// Displays statistics and summary information
// ============================================

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ============================================
// StatCard Component
// Reusable card for displaying a single statistic
// ============================================
function StatCard({ title, value, icon, color }) {
  return (
    <div className={`card stat-card bg-${color} text-white mb-4`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            {/* Display the statistic title */}
            <h6 className="card-subtitle mb-2 text-white-50">{title}</h6>
            {/* Display the statistic value */}
            <h2 className="stat-number mb-0">{value}</h2>
          </div>
          {/* Display icon on the right side */}
          <i className={`bi ${icon} display-4`}></i>
        </div>
      </div>
    </div>
  );
}

// ============================================
// Reports Component (Main)
// Fetches and displays all statistics
// ============================================
function Reports() {
  // State to store statistics data
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalProducts: 0,
    totalSales: 0,
    totalRevenue: 0
  });
  
  // State to track loading status
  const [loading, setLoading] = useState(true);
  
  // State to store any error messages
  const [error, setError] = useState(null);

  // useEffect runs when component mounts (loads data on page load)
  useEffect(() => {
    fetchStats();
  }, []);  // Empty array means run only once when component mounts

  // Function to fetch statistics from backend API
  const fetchStats = async () => {
    try {
      // Make GET request to the reports/stats endpoint
      const response = await axios.get('/api/reports/stats');
      
      // Update state with received data
      setStats(response.data);
      
      // Set loading to false since data is loaded
      setLoading(false);
    } catch (err) {
      // If request fails, log error and update error state
      console.error('Error fetching statistics:', err);
      setError('Failed to load statistics. Make sure the backend server is running.');
      setLoading(false);
    }
  };

  // If data is still loading, show loading spinner
  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // If there was an error, show error message
  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <i className="bi bi-exclamation-triangle me-2"></i>
        {error}
        <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchStats}>
          Retry
        </button>
      </div>
    );
  }

  // Main render - display dashboard with statistics
  return (
    <div>
      {/* Page header with title */}
      <div className="page-header d-flex justify-content-between align-items-center">
        <h1>
          <i className="bi bi-speedometer2 me-2"></i>
          Dashboard
        </h1>
        <button className="btn btn-outline-primary" onClick={fetchStats}>
          <i className="bi bi-arrow-clockwise me-1"></i>
          Refresh
        </button>
      </div>

      {/* Statistics cards in a grid layout */}
      <div className="row">
        {/* Total Customers Card */}
        <div className="col-md-3">
          <StatCard
            title="Total Customers"
            value={stats.totalCustomers}
            icon="bi-people"
            color="primary"
          />
        </div>

        {/* Total Products Card */}
        <div className="col-md-3">
          <StatCard
            title="Total Products"
            value={stats.totalProducts}
            icon="bi-box-seam"
            color="success"
          />
        </div>

        {/* Total Sales Card */}
        <div className="col-md-3">
          <StatCard
            title="Total Sales"
            value={stats.totalSales}
            icon="bi-cart"
            color="warning"
          />
        </div>

        {/* Total Revenue Card */}
        <div className="col-md-3">
          <StatCard
            title="Total Revenue"
            value={`$${stats.totalRevenue ? parseFloat(stats.totalRevenue).toFixed(2) : '0.00'}`}
            icon="bi-currency-dollar"
            color="danger"
          />
        </div>
      </div>

      {/* Quick actions section */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5><i className="bi bi-lightning me-2"></i>Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-4 mb-3">
                  <a href="/customers" className="btn btn-outline-primary w-100">
                    <i className="bi bi-person-plus me-2"></i>
                    Add New Customer
                  </a>
                </div>
                <div className="col-md-4 mb-3">
                  <a href="/products" className="btn btn-outline-success w-100">
                    <i className="bi bi-box-plus me-2"></i>
                    Add New Product
                  </a>
                </div>
                <div className="col-md-4 mb-3">
                  <a href="/sales" className="btn btn-outline-warning w-100">
                    <i className="bi bi-cart-plus me-2"></i>
                    Record New Sale
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export the Reports component
export default Reports;