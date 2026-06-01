// ============================================
// Products Component
// Handles all product management operations (CRUD)
// ============================================

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ============================================
// ProductForm Component
// Form for adding/editing products
// ============================================
function ProductForm({ product, onSubmit, onCancel }) {
  // State to hold form input values
  const [formData, setFormData] = useState({
    productName: '',
    quantitySold: 0,
    unitPrice: ''
  });

  // When editing, populate form with existing product data
  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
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
        {/* Product Name input */}
        <div className="col-md-8 mb-3">
          <label htmlFor="productName" className="form-label">Product Name *</label>
          <input
            type="text"
            className="form-control"
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            required
            placeholder="Enter product name"
          />
        </div>

        {/* Unit Price input */}
        <div className="col-md-4 mb-3">
          <label htmlFor="unitPrice" className="form-label">Unit Price ($) *</label>
          <input
            type="number"
            className="form-control"
            id="unitPrice"
            name="unitPrice"
            value={formData.unitPrice}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Quantity Sold (readonly when editing, hidden when adding) */}
      {product && (
        <div className="mb-3">
          <label htmlFor="quantitySold" className="form-label">Quantity Sold</label>
          <input
            type="number"
            className="form-control"
            id="quantitySold"
            name="quantitySold"
            value={formData.quantitySold}
            onChange={handleChange}
            readOnly
          />
          <small className="text-muted">This is automatically updated when sales are made.</small>
        </div>
      )}

      {/* Submit and Cancel buttons */}
      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-secondary me-2" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-success">
          <i className="bi bi-save me-1"></i>
          {product ? 'Update Product' : 'Add Product'}
        </button>
      </div>
    </form>
  );
}

// ============================================
// Products Component (Main)
// Displays product list and manages CRUD operations
// ============================================
function Products() {
  // State to store list of products
  const [products, setProducts] = useState([]);
  
  // State to track loading status
  const [loading, setLoading] = useState(true);
  
  // State for error messages
  const [error, setError] = useState(null);
  
  // State to track if we're showing the form
  const [showForm, setShowForm] = useState(false);
  
  // State for the product being edited (null when adding new)
  const [editingProduct, setEditingProduct] = useState(null);
  
  // State for success/error messages
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch products when component mounts
  useEffect(() => {
    fetchProducts();
  }, []);

  // Function to fetch all products from API
  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Make sure the backend server is running.');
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
      if (editingProduct) {
        // UPDATE existing product
        await axios.put(`/api/products/${editingProduct.productCode}`, formData);
        showMessage('success', 'Product updated successfully!');
      } else {
        // CREATE new product
        await axios.post('/api/products', formData);
        showMessage('success', 'Product added successfully!');
      }
      
      // Refresh the product list
      fetchProducts();
      
      // Hide the form
      setShowForm(false);
      setEditingProduct(null);
    } catch (err) {
      console.error('Error saving product:', err);
      showMessage('danger', 'Failed to save product.');
    }
  };

  // Handle delete product
  const handleDelete = async (productCode) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await axios.delete(`/api/products/${productCode}`);
      showMessage('success', 'Product deleted successfully!');
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      showMessage('danger', 'Failed to delete product.');
    }
  };

  // Handle edit button click
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Handle cancel button click
  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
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
        <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchProducts}>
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
          <i className="bi bi-box-seam me-2"></i>
          Products
        </h1>
        {!showForm && (
          <button className="btn btn-success" onClick={() => setShowForm(true)}>
            <i className="bi bi-box-plus me-1"></i>
            Add Product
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
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h5>
          </div>
          <div className="card-body">
            <ProductForm
              product={editingProduct}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      {/* Products table */}
      <div className="card">
        <div className="card-header">
          <h5><i className="bi bi-list me-2"></i>Product List</h5>
        </div>
        <div className="card-body">
          {products.length === 0 ? (
            <p className="text-muted text-center">No products found. Add your first product!</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Code</th>
                    <th>Product Name</th>
                    <th>Unit Price</th>
                    <th>Qty Sold</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.productCode}>
                      <td>{product.productCode}</td>
                      <td>{product.productName}</td>
                      <td>{formatPrice(product.unitPrice)}</td>
                      <td>
                        <span className="badge bg-info">{product.quantitySold}</span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-1"
                          onClick={() => handleEdit(product)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(product.productCode)}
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

// Export the Products component
export default Products;