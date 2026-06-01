-- ============================================
-- Sales Record Management System (SRMS)
-- Database Setup Script for MySQL
-- ============================================

-- Create the database
CREATE DATABASE IF NOT EXISTS SRMS;

-- Select the database for use
USE SRMS;

-- ============================================
-- Table: Customer
-- Stores customer information
-- ============================================
CREATE TABLE IF NOT EXISTS Customer (
    customerNumber INT AUTO_INCREMENT PRIMARY KEY,  -- Unique ID for each customer, auto-increments
    firstName VARCHAR(50) NOT NULL,                  -- Customer's first name
    lastName VARCHAR(50) NOT NULL,                   -- Customer's last name
    telephone VARCHAR(20),                           -- Customer's phone number
    address VARCHAR(255)                             -- Customer's address
);

-- ============================================
-- Table: Product
-- Stores product information
-- ============================================
CREATE TABLE IF NOT EXISTS Product (
    productCode INT AUTO_INCREMENT PRIMARY KEY,      -- Unique ID for each product, auto-increments
    productName VARCHAR(100) NOT NULL,               -- Name of the product
    quantitySold INT DEFAULT 0,                      -- Total quantity sold (for tracking)
    unitPrice DECIMAL(10, 2) NOT NULL                -- Price per unit of the product
);

-- ============================================
-- Table: Sale
-- Stores sales transactions
-- Links customers and products together
-- ============================================
CREATE TABLE IF NOT EXISTS Sale (
    invoiceNumber INT AUTO_INCREMENT PRIMARY KEY,    -- Unique ID for each sale, auto-increments
    customerNumber INT NOT NULL,                     -- Foreign key to Customer table
    productCode INT NOT NULL,                        -- Foreign key to Product table
    salesDate DATE NOT NULL,                         -- Date when the sale occurred
    paymentMethod VARCHAR(50) NOT NULL,              -- How the customer paid (cash, card, etc.)
    totalAmountPaid DECIMAL(10, 2) NOT NULL,         -- Total amount paid for this sale
    
    -- Foreign key constraints to maintain data integrity
    FOREIGN KEY (customerNumber) REFERENCES Customer(customerNumber) ON DELETE CASCADE,
    FOREIGN KEY (productCode) REFERENCES Product(productCode) ON DELETE CASCADE
);

-- ============================================
-- Insert sample data for testing
-- ============================================

-- Sample customers
INSERT INTO Customer (firstName, lastName, telephone, address) VALUES
('John', 'Doe', '555-0101', '123 Main Street, City'),
('Jane', 'Smith', '555-0102', '456 Oak Avenue, Town'),
('Bob', 'Johnson', '555-0103', '789 Pine Road, Village');

-- Sample products
INSERT INTO Product (productName, quantitySold, unitPrice) VALUES
('Laptop', 0, 999.99),
('Mouse', 0, 29.99),
('Keyboard', 0, 79.99),
('Monitor', 0, 299.99);

-- Sample sales
INSERT INTO Sale (customerNumber, productCode, salesDate, paymentMethod, totalAmountPaid) VALUES
(1, 1, '2024-01-15', 'Credit Card', 999.99),
(2, 2, '2024-01-16', 'Cash', 29.99),
(3, 3, '2024-01-17', 'Debit Card', 79.99);