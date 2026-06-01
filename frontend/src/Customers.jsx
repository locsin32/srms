// ============================================
// Customers Component
// Handles all customer management operations (CRUD)
// ============================================

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ============================================
// CustomerForm Component
// Form for adding/editing customers
// ============================================
function CustomerForm({ customer, onSubmit, onCancel }) {
  // State to hold form input values
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    telephone: '',
    address: ''
  });

  // When editing, populate form with existing customer data
  useEffect(() => {
    if (customer) {
      setFormData(customer);
    }
  }, [customer]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,  // Keep other fields unchanged
      [name]: value  // Update only the changed field
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page reload
    onSubmit(formData);   // Call parent's submit handler
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        {/* First Name input */}
        <div className="col-md-6 mb-3">
          <label htmlFor="firstName" className="form-label">First Name *</label>
          <input
            type="text"
            className="form-control"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="Enter first name"
          />
        </div>

        {/* Last Name input */}
        <div className="col-md-6 mb-3">
          <label htmlFor="lastName" className="form-label">Last Name *</label>
          <input
            type="text"
            className="form-control"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            placeholder="Enter last name"
          />
        </div>
      </div>

      <div className="row">
        {/* Telephone input */}
        <div className="col-md-6 mb-3">
          <label htmlFor="telephone" className="form-label">Telephone</label>
          <input
            type="text"
            className="form-control"
            id="telephone"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            placeholder="Enter telephone number"
          />
        </div>

        {/* Address input */}
        <div className="col-md-6 mb-3">
          <label htmlFor="address" className="form-label">Address</label>
          <input
            type="text"
            className="form-control"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
          />
        </div>
      </div>

      {/* Submit and Cancel buttons */}
      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-secondary me-2" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          <i className="bi bi-save me-1"></i>
          {customer ? 'Update Customer' : 'Add Customer'}
        </button>
      </div>
    </form>
  );
}

// ============================================
// Customers Component (Main)
// Displays customer list and manages CRUD operations
// ============================================
function Customers() {
  // State to store list of customers
  const [customers, setCustomers] = useState([]);
  
  // State to track loading status
  const [loading, setLoading] = useState(true);
  
  // State for error messages
  const [error, setError] = useState(null);
  
  // State to track if we're showing the form
  const [showForm, setShowForm] = useState(false);
  
  // State for the customer being edited (null when adding new)
  const [editingCustomer, setEditingCustomer] = useState(null);
  
  // State for success/error messages
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch customers when component mounts
  useEffect(() => {
    fetchCustomers();
  }, []);

  // Function to fetch all customers from API
  const fetchCustomers = async () => {
    try {
      const response = await axios.get('/api/customers');
      setCustomers(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching customers:', err);
      setError('Failed to load customers. Make sure the backend server is running.');
      setLoading(false);
    }
  };

  // Function to show success/error messages temporarily
  const showMessage = (type, text) => {
    setMessage({ type, text });
    // Clear message after 3 seconds
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  // Handle form submission (add or update)
  const handleSubmit = async (formData) => {
    try {
      if (editingCustomer) {
        // UPDATE existing customer
        await axios.put(`/api/customers/${editingCustomer.customerNumber}`, formData);
        showMessage('success', 'Customer updated successfully!');
      } else {
        // CREATE new customer
        await axios.post('/api/customers', formData);
        showMessage('success', 'Customer added successfully!');
      }
      
      // Refresh the customer list
      fetchCustomers();
      
      // Hide the form
      setShowForm(false);
      setEditingCustomer(null);
    } catch (err) {
      console.error('Error saving customer:', err);
      showMessage('danger', 'Failed to save customer.');
    }
  };

  // Handle delete customer
  const handleDelete = async (customerNumber) => {
    // Confirm deletion with user
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    try {
      await axios.delete(`/api/customers/${customerNumber}`);
      showMessage('success', 'Customer deleted successfully!');
      fetchCustomers();
    } catch (err) {
      console.error('Error deleting customer:', err);
      showMessage('danger', 'Failed to delete customer.');
    }
  };

  // Handle edit button click
  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  // Handle cancel button click
  const handleCancel = () => {
    setShowForm(false);
    setEditingCustomer(null);
  };

  // Show loading spinner while fetching data
  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Show error if fetch failed
  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <i className="bi bi-exclamation-triangle me-2"></i>
        {error}
        <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchCustomers}>
          Retry
        </button>
      </div>
    );
  }

  // Main render
  return (
    <div>
      {/* Page header */}
      <div className="page-header d-flex justify-content-between align-items-center">
        <h1>
          <i className="bi bi-people me-2"></i>
          Customers
        </h1>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            <i className="bi bi-person-plus me-1"></i>
            Add Customer
          </button>
        )}
      </div>

      {/* Show success/error message if any */}
      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
        </div>
      )}

      {/* Show form when adding/editing */}
      {showForm && (
        <div className="card mb-4">
          <div className="card-header">
            <h5>
              <i className="bi bi-pencil me-2"></i>
              {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
            </h5>
          </div>
          <div className="card-body">
            <CustomerForm
              customer={editingCustomer}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      {/* Customers table */}
      <div className="card">
        <div className="card-header">
          <h5><i className="bi bi-list me-2"></i>Customer List</h5>
        </div>
        <div className="card-body">
          {customers.length === 0 ? (
            <p className="text-muted text-center">No customers found. Add your first customer!</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Telephone</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.customerNumber}>
                      <td>{customer.customerNumber}</td>
                      <td>{customer.firstName}</td>
                      <td>{customer.lastName}</td>
                      <td>{customer.telephone || '-'}</td>
                      <td>{customer.address || '-'}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-1"
                          onClick={() => handleEdit(customer)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(customer.customerNumber)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Export the Customers component
export default Customers;