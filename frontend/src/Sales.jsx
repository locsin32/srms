// ============================================
// Sales Component
// Handles all sale management operations (CRUD)
// ============================================

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ============================================
// SaleForm Component
// Form for adding/editing sales
// ============================================
function SaleForm({ sale, customers, products, onSubmit, onCancel }) {
  // State to hold form input values
  const [formData, setFormData] = useState({
    customerNumber: '',
    productCode: '',
    salesDate: new Date().toISOString().split('T')[0], // Today's date
    paymentMethod: 'Cash',
    totalAmountPaid: ''
  });

  // When editing, populate form with existing sale data
  useEffect(() => {
    if (sale) {
      setFormData(sale);
    }
  }, [sale]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle product selection change - auto-fill price
  const handleProductChange = (e) => {
    const productId = e.target.value;
    const product = products.find(p => p.productCode === parseInt(productId));
    
    setFormData(prevData => ({
      ...prevData,
      productCode: productId,
      totalAmountPaid: product ? product.unitPrice : ''
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        {/* Customer dropdown */}
        <div className="col-md-6 mb-3">
          <label htmlFor="customerNumber" className="form-label">Customer *</label>
          <select
            className="form-select"
            id="customerNumber"
            name="customerNumber"
            value={formData.customerNumber}
            onChange={handleChange}
            required
          >
            <option value="">Select a customer</option>
            {customers.map(customer => (
              <option key={customer.customerNumber} value={customer.customerNumber}>
                {customer.firstName} {customer.lastName}
              </option>
            ))}
          </select>
        </div>

        {/* Product dropdown */}
        <div className="col-md-6 mb-3">
          <label htmlFor="productCode" className="form-label">Product *</label>
          <select
            className="form-select"
            id="productCode"
            name="productCode"
            value={formData.productCode}
            onChange={handleProductChange}
            required
          >
            <option value="">Select a product</option>
            {products.map(product => (
              <option key={product.productCode} value={product.productCode}>
                {product.productName} - ${product.unitPrice}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        {/* Sales Date input */}
        <div className="col-md-6 mb-3">
          <label htmlFor="salesDate" className="form-label">Sales Date *</label>
          <input
            type="date"
            className="form-control"
            id="salesDate"
            name="salesDate"
            value={formData.salesDate}
            onChange={handleChange}
            required
          />
        </div>

        {/* Payment Method dropdown */}
        <div className="col-md-6 mb-3">
          <label htmlFor="paymentMethod" className="form-label">Payment Method *</label>
          <select
            className="form-select"
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            required
          >
            <option value="Cash">Cash</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="Check">Check</option>
            <option value="Mobile Payment">Mobile Payment</option>
          </select>
        </div>
      </div>

      <div className="row">
        {/* Total Amount Paid input */}
        <div className="col-md-6 mb-3">
          <label htmlFor="totalAmountPaid" className="form-label">Total Amount Paid ($) *</label>
          <input
            type="number"
            className="form-control"
            id="totalAmountPaid"
            name="totalAmountPaid"
            value={formData.totalAmountPaid}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Submit and Cancel buttons */}
      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-secondary me-2" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-warning">
          <i className="bi bi-save me-1"></i>
          {sale ? 'Update Sale' : 'Record Sale'}
        </button>
      </div>
    </form>
  );
}

// ============================================
// Sales Component (Main)
// Displays sales list and manages CRUD operations
// ============================================
function Sales() {
  // State to store list of sales
  const [sales, setSales] = useState([]);
  
  // State to store list of customers (for dropdown)
  const [customers, setCustomers] = useState([]);
  
  // State to store list of products (for dropdown)
  const [products, setProducts] = useState([]);
  
  // State to track loading status
  const [loading, setLoading] = useState(true);
  
  // State for error messages
  const [error, setError] = useState(null);
  
  // State to track if we're showing the form
  const [showForm, setShowForm] = useState(false);
  
  // State for the sale being edited (null when adding new)
  const [editingSale, setEditingSale] = useState(null);
  
  // State for success/error messages
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch data when component mounts
  useEffect(() => {
    fetchData();
  }, []);

  // Function to fetch all data from API
  const fetchData = async () => {
    try {
      // Fetch sales, customers, and products in parallel
      const [salesRes, customersRes, productsRes] = await Promise.all([
        axios.get('/api/sales'),
        axios.get('/api/customers'),
        axios.get('/api/products')
      ]);
      
      setSales(salesRes.data);
      setCustomers(customersRes.data);
      setProducts(productsRes.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load data. Make sure the backend server is running.');
      setLoading(false);
    }
  };

  // Function to show success/error messages temporarily
  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  // Handle form submission (add or update)
  const handleSubmit = async (formData) => {
    try {
      if (editingSale) {
        // UPDATE existing sale
        await axios.put(`/api/sales/${editingSale.invoiceNumber}`, formData);
        showMessage('success', 'Sale updated successfully!');
      } else {
        // CREATE new sale
        await axios.post('/api/sales', formData);
        showMessage('success', 'Sale recorded successfully!');
      }
      
      // Refresh the data
      fetchData();
      
      // Hide the form
      setShowForm(false);
      setEditingSale(null);
    } catch (err) {
      console.error('Error saving sale:', err);
      showMessage('danger', 'Failed to save sale.');
    }
  };

  // Handle delete sale
  const handleDelete = async (invoiceNumber) => {
    if (!window.confirm('Are you sure you want to delete this sale?')) {
      return;
    }

    try {
      await axios.delete(`/api/sales/${invoiceNumber}`);
      showMessage('success', 'Sale deleted successfully!');
      fetchData();
    } catch (err) {
      console.error('Error deleting sale:', err);
      showMessage('danger', 'Failed to delete sale.');
    }
  };

  // Handle edit button click
  const handleEdit = (sale) => {
    setEditingSale(sale);
    setShowForm(true);
  };

  // Handle cancel button click
  const handleCancel = () => {
    setShowForm(false);
    setEditingSale(null);
  };

  // Format date to readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Format price as currency
  const formatPrice = (price) => {
    return `$${parseFloat(price).toFixed(2)}`;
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
        <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchData}>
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
          <i className="bi bi-cart me-2"></i>
          Sales
        </h1>
        {!showForm && (
          <button className="btn btn-warning" onClick={() => setShowForm(true)}>
            <i className="bi bi-cart-plus me-1"></i>
            Record Sale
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
              {editingSale ? 'Edit Sale' : 'Record New Sale'}
            </h5>
          </div>
          <div className="card-body">
            <SaleForm
              sale={editingSale}
              customers={customers}
              products={products}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      {/* Sales table */}
      <div className="card">
        <div className="card-header">
          <h5><i className="bi bi-list me-2"></i>Sales History</h5>
        </div>
        <div className="card-body">
          {sales.length === 0 ? (
            <p className="text-muted text-center">No sales recorded yet. Record your first sale!</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Invoice #</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Payment</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((sale) => (
                    <tr key={sale.invoiceNumber}>
                      <td>#{sale.invoiceNumber}</td>
                      <td>{sale.firstName} {sale.lastName}</td>
                      <td>{sale.productName}</td>
                      <td>{formatDate(sale.salesDate)}</td>
                      <td>
                        <span className="badge bg-secondary">{sale.paymentMethod}</span>
                      </td>
                      <td className="fw-bold">{formatPrice(sale.totalAmountPaid)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-1"
                          onClick={() => handleEdit(sale)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(sale.invoiceNumber)}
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

// Export the Sales component
export default Sales;