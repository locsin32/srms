// ============================================
// Database Connection Configuration
// This file handles the MySQL database connection
// ============================================

// Import the mysql2 library for MySQL connection
const mysql = require('mysql2');

// Create a connection pool to the MySQL database
// A pool allows multiple connections to be managed efficiently
const db = mysql.createPool({
    host: 'localhost',        
    user: 'root',             
    password: '',             
    database: 'SRMS',         
    waitForConnections: true, 
    connectionLimit: 10,     
    queueLimit: 0            
});

// Test the database connection
db.getConnection((err, connection) => {
    if (err) {
        // If connection fails, log the error
        console.error(' Database connection failed:', err.message);
        return;
    }
    // If connection succeeds, log success message
    console.log('✅ Connected to MySQL database successfully!');
    // Release the connection back to the pool
    connection.release();
});

// Export the database pool so other files can use it
module.exports = db;