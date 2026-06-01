// ============================================
// Main Server File - Express API Server
// This file contains all API endpoints for CRUD operations
// ============================================

// Import required libraries
const express = require('express');     // Web framework for Node.js
const cors = require('cors');           // Enable Cross-Origin Resource Sharing
const db = require('./db');             // Import our database connection

// Create Express application
const app = express();

// Define the port number the server will run on
const PORT = 5000;

// ============================================
// Middleware Configuration
// ============================================

// Enable CORS - allows frontend to communicate with backend
// This is necessary because frontend and backend run on different ports
app.use(cors());

// Parse incoming JSON requests
// This allows us to receive JSON data in request body
app.use(express.json());

// Parse URL-encoded data (form submissions)
app.use(express.urlencoded({ extended: true }));

// ============================================
// CUSTOMER API ENDPOINTS
// ============================================

// GET all customers
// Route: GET /api/customers
app.get('/api/customers', (req, res) => {
    // SQL query to select all customers
    const sql = 'SELECT * FROM Customer ORDER BY customerNumber DESC';
    
    // Execute the query
    db.query(sql, (err, results) => {
        if (err) {
            // If error occurs, send error response
            console.error('Error fetching customers:', err);
            return res.status(500).json({ error: 'Failed to fetch customers' });
        }
        // Send customers as JSON response
        res.json(results);
    });
});

// GET single customer by ID
// Route: GET /api/customers/:id
app.get('/api/customers/:id', (req, res) => {
    const customerId = req.params.id;  // Get ID from URL parameters
    const sql = 'SELECT * FROM Customer WHERE customerNumber = ?';
    
    db.query(sql, [customerId], (err, results) => {
        if (err) {
            console.error('Error fetching customer:', err);
            return res.status(500).json({ error: 'Failed to fetch customer' });
        }
        if (results.length === 0) {
            // If no customer found
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json(results[0]);
    });
});

// POST create new customer
// Route: POST /api/customers
app.post('/api/customers', (req, res) => {
    // Extract data from request body
    const { firstName, lastName, telephone, address } = req.body;
    
    // SQL query to insert new customer
    const sql = 'INSERT INTO Customer (firstName, lastName, telephone, address) VALUES (?, ?, ?, ?)';
    
    db.query(sql, [firstName, lastName, telephone, address], (err, result) => {
        if (err) {
            console.error('Error creating customer:', err);
            return res.status(500).json({ error: 'Failed to create customer' });
        }
        // Send success response with new customer ID
        res.status(201).json({ 
            message: 'Customer created successfully',
            customerNumber: result.insertId 
        });
    });
});

// PUT update customer
// Route: PUT /api/customers/:id
app.put('/api/customers/:id', (req, res) => {
    const customerId = req.params.id;
    const { firstName, lastName, telephone, address } = req.body;
    
    const sql = 'UPDATE Customer SET firstName = ?, lastName = ?, telephone = ?, address = ? WHERE customerNumber = ?';
    
    db.query(sql, [firstName, lastName, telephone, address, customerId], (err, result) => {
        if (err) {
            console.error('Error updating customer:', err);
            return res.status(500).json({ error: 'Failed to update customer' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json({ message: 'Customer updated successfully' });
    });
});

// DELETE customer
// Route: DELETE /api/customers/:id
app.delete('/api/customers/:id', (req, res) => {
    const customerId = req.params.id;
    const sql = 'DELETE FROM Customer WHERE customerNumber = ?';
    
    db.query(sql, [customerId], (err, result) => {
        if (err) {
            console.error('Error deleting customer:', err);
            return res.status(500).json({ error: 'Failed to delete customer' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json({ message: 'Customer deleted successfully' });
    });
});

// ============================================
// PRODUCT API ENDPOINTS
// ============================================

// GET all products
// Route: GET /api/products
app.get('/api/products', (req, res) => {
    const sql = 'SELECT * FROM Product ORDER BY productCode DESC';
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching products:', err);
            return res.status(500).json({ error: 'Failed to fetch products' });
        }
        res.json(results);
    });
});

// GET single product by ID
// Route: GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
    const productId = req.params.id;
    const sql = 'SELECT * FROM Product WHERE productCode = ?';
    
    db.query(sql, [productId], (err, results) => {
        if (err) {
            console.error('Error fetching product:', err);
            return res.status(500).json({ error: 'Failed to fetch product' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(results[0]);
    });
});

// POST create new product
// Route: POST /api/products
app.post('/api/products', (req, res) => {
    const { productName, quantitySold, unitPrice } = req.body;
    
    // Set default quantitySold to 0 if not provided
    const quantity = quantitySold || 0;
    
    const sql = 'INSERT INTO Product (productName, quantitySold, unitPrice) VALUES (?, ?, ?)';
    
    db.query(sql, [productName, quantity, unitPrice], (err, result) => {
        if (err) {
            console.error('Error creating product:', err);
            return res.status(500).json({ error: 'Failed to create product' });
        }
        res.status(201).json({ 
            message: 'Product created successfully',
            productCode: result.insertId 
        });
    });
});

// PUT update product
// Route: PUT /api/products/:id
app.put('/api/products/:id', (req, res) => {
    const productId = req.params.id;
    const { productName, quantitySold, unitPrice } = req.body;
    
    const sql = 'UPDATE Product SET productName = ?, quantitySold = ?, unitPrice = ? WHERE productCode = ?';
    
    db.query(sql, [productName, quantitySold, unitPrice, productId], (err, result) => {
        if (err) {
            console.error('Error updating product:', err);
            return res.status(500).json({ error: 'Failed to update product' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json({ message: 'Product updated successfully' });
    });
});

// DELETE product
// Route: DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
    const productId = req.params.id;
    const sql = 'DELETE FROM Product WHERE productCode = ?';
    
    db.query(sql, [productId], (err, result) => {
        if (err) {
            console.error('Error deleting product:', err);
            return res.status(500).json({ error: 'Failed to delete product' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json({ message: 'Product deleted successfully' });
    });
});

// ============================================
// SALE API ENDPOINTS
// ============================================

// GET all sales with customer and product details
// Route: GET /api/sales
app.get('/api/sales', (req, res) => {
    // Join Sale table with Customer and Product tables
    const sql = `
        SELECT 
            s.invoiceNumber,
            s.customerNumber,
            c.firstName,
            c.lastName,
            s.productCode,
            p.productName,
            s.salesDate,
            s.paymentMethod,
            s.totalAmountPaid
        FROM Sale s
        JOIN Customer c ON s.customerNumber = c.customerNumber
        JOIN Product p ON s.productCode = p.productCode
        ORDER BY s.invoiceNumber DESC
    `;
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching sales:', err);
            return res.status(500).json({ error: 'Failed to fetch sales' });
        }
        res.json(results);
    });
});

// GET single sale by invoice number
// Route: GET /api/sales/:id
app.get('/api/sales/:id', (req, res) => {
    const invoiceNumber = req.params.id;
    const sql = `
        SELECT 
            s.*,
            c.firstName,
            c.lastName,
            p.productName
        FROM Sale s
        JOIN Customer c ON s.customerNumber = c.customerNumber
        JOIN Product p ON s.productCode = p.productCode
        WHERE s.invoiceNumber = ?
    `;
    
    db.query(sql, [invoiceNumber], (err, results) => {
        if (err) {
            console.error('Error fetching sale:', err);
            return res.status(500).json({ error: 'Failed to fetch sale' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Sale not found' });
        }
        res.json(results[0]);
    });
});

// POST create new sale
// Route: POST /api/sales
app.post('/api/sales', (req, res) => {
    const { customerNumber, productCode, salesDate, paymentMethod, totalAmountPaid } = req.body;
    
    const sql = 'INSERT INTO Sale (customerNumber, productCode, salesDate, paymentMethod, totalAmountPaid) VALUES (?, ?, ?, ?, ?)';
    
    db.query(sql, [customerNumber, productCode, salesDate, paymentMethod, totalAmountPaid], (err, result) => {
        if (err) {
            console.error('Error creating sale:', err);
            return res.status(500).json({ error: 'Failed to create sale' });
        }
        
        // Update product quantity sold
        const updateSql = 'UPDATE Product SET quantitySold = quantitySold + 1 WHERE productCode = ?';
        db.query(updateSql, [productCode], (updateErr) => {
            if (updateErr) {
                console.error('Error updating product quantity:', updateErr);
            }
        });
        
        res.status(201).json({ 
            message: 'Sale recorded successfully',
            invoiceNumber: result.insertId 
        });
    });
});

// PUT update sale
// Route: PUT /api/sales/:id
app.put('/api/sales/:id', (req, res) => {
    const invoiceNumber = req.params.id;
    const { customerNumber, productCode, salesDate, paymentMethod, totalAmountPaid } = req.body;
    
    const sql = 'UPDATE Sale SET customerNumber = ?, productCode = ?, salesDate = ?, paymentMethod = ?, totalAmountPaid = ? WHERE invoiceNumber = ?';
    
    db.query(sql, [customerNumber, productCode, salesDate, paymentMethod, totalAmountPaid, invoiceNumber], (err, result) => {
        if (err) {
            console.error('Error updating sale:', err);
            return res.status(500).json({ error: 'Failed to update sale' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Sale not found' });
        }
        res.json({ message: 'Sale updated successfully' });
    });
});

// DELETE sale
// Route: DELETE /api/sales/:id
app.delete('/api/sales/:id', (req, res) => {
    const invoiceNumber = req.params.id;
    const sql = 'DELETE FROM Sale WHERE invoiceNumber = ?';
    
    db.query(sql, [invoiceNumber], (err, result) => {
        if (err) {
            console.error('Error deleting sale:', err);
            return res.status(500).json({ error: 'Failed to delete sale' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Sale not found' });
        }
        res.json({ message: 'Sale deleted successfully' });
    });
});

// ============================================
// REPORTS API ENDPOINTS
// ============================================

// GET dashboard statistics
// Route: GET /api/reports/stats
app.get('/api/reports/stats', (req, res) => {
    // Query to get total number of customers
    const customerQuery = 'SELECT COUNT(*) as totalCustomers FROM Customer';
    // Query to get total number of products
    const productQuery = 'SELECT COUNT(*) as totalProducts FROM Product';
    // Query to get total number of sales
    const saleQuery = 'SELECT COUNT(*) as totalSales, SUM(totalAmountPaid) as totalRevenue FROM Sale';
    
    // Execute all queries
    db.query(customerQuery, (err, customerResult) => {
        if (err) {
            console.error('Error fetching customer stats:', err);
            return res.status(500).json({ error: 'Failed to fetch stats' });
        }
        
        db.query(productQuery, (err, productResult) => {
            if (err) {
                console.error('Error fetching product stats:', err);
                return res.status(500).json({ error: 'Failed to fetch stats' });
            }
            
            db.query(saleQuery, (err, saleResult) => {
                if (err) {
                    console.error('Error fetching sale stats:', err);
                    return res.status(500).json({ error: 'Failed to fetch stats' });
                }
                
                // Combine all results into one response
                const stats = {
                    totalCustomers: customerResult[0].totalCustomers,
                    totalProducts: productResult[0].totalProducts,
                    totalSales: saleResult[0].totalSales || 0,
                    totalRevenue: saleResult[0].totalRevenue || 0
                };
                
                res.json(stats);
            });
        });
    });
});

// ============================================
// START THE SERVER
// ============================================

// Start the Express server and listen on the specified port
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📡 API endpoints available at:`);
    console.log(`   - GET/POST/PUT/DELETE /api/customers`);
    console.log(`   - GET/POST/PUT/DELETE /api/products`);
    console.log(`   - GET/POST/PUT/DELETE /api/sales`);
    console.log(`   - GET /api/reports/stats`);
});