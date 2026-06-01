# Sales Record Management System (SRMS)

A simple and beginner-friendly full-stack web application for managing sales records, built with React.js, Node.js/Express.js, and MySQL.

## 📋 Features

- **Dashboard**: View statistics (total customers, products, sales, and revenue)
- **Customer Management**: Add, view, edit, and delete customers
- **Product Management**: Add, view, edit, and delete products
- **Sales Management**: Record, view, edit, and delete sales
- **Reports**: View summary statistics

## 🛠️ Technology Stack

### Frontend
- React.js 18
- React Router DOM (for navigation)
- Axios (for API calls)
- Bootstrap 5 (for styling)
- Vite (build tool)

### Backend
- Node.js
- Express.js
- MySQL2 (database driver)
- CORS (for cross-origin requests)

### Database
- MySQL

## 📁 Project Structure

```
srms/
├── database.sql          # SQL script to create database and tables
├── backend/
│   ├── package.json      # Backend dependencies
│   ├── db.js            # MySQL connection configuration
│   └── server.js        # Express server with API endpoints
├── frontend/
│   ├── package.json      # Frontend dependencies
│   ├── vite.config.js   # Vite configuration
│   ├── index.html       # HTML entry point
│   └── src/
│       ├── main.jsx     # React entry point
│       ├── App.jsx      # Main app with routing
│       ├── index.css    # Custom styles
│       ├── Reports.jsx  # Dashboard component
│       ├── Customers.jsx # Customer management
│       ├── Products.jsx  # Product management
│       └── Sales.jsx     # Sales management
└── README.md
```

## 🔐 Login Information

The system is protected with authentication. Only admin users can access the system.

**Default Login Credentials:**
- **Username:** `admin`
- **Password:** `admin123`

When you logout, you will be redirected to the login page and must enter these credentials to access the system again.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Step 1: Set Up MySQL Database

1. Start your MySQL server (e.g., via XAMPP, WAMP, or MySQL service)

2. Open MySQL command line or phpMyAdmin

3. Run the SQL script to create the database and tables:

```bash
# If using MySQL command line
mysql -u root -p < database.sql
```

Or copy and paste the contents of `database.sql` into phpMyAdmin's SQL tab.

### Step 2: Configure Database Connection

Open `backend/db.js` and update the database credentials if needed:

```javascript
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',        // Your MySQL username
    password: '',        // Your MySQL password
    database: 'SRMS'
});
```

### Step 3: Install and Start Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend server will start on `http://localhost:5000`

### Step 4: Install and Start Frontend

Open a new terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:3000`

## 📱 Usage

1. Open your browser and go to `http://localhost:3000`

2. You'll see the Dashboard with statistics

3. Use the navigation menu to:
   - Add and manage Customers
   - Add and manage Products
   - Record and view Sales

4. The Dashboard automatically updates with the latest statistics

## 🔗 API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get single customer
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Sales
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get single sale
- `POST /api/sales` - Create new sale
- `PUT /api/sales/:id` - Update sale
- `DELETE /api/sales/:id` - Delete sale

### Reports
- `GET /api/reports/stats` - Get dashboard statistics

## 🎨 Features Explained

### Customer Management
- Add new customers with name, telephone, and address
- View all customers in a table
- Edit existing customer information
- Delete customers (with confirmation)

### Product Management
- Add new products with name and price
- Track quantity sold for each product
- Edit product information
- Delete products (with confirmation)

### Sales Management
- Record new sales by selecting customer and product
- Choose payment method (Cash, Credit Card, etc.)
- Automatically calculates total amount
- View complete sales history
- Edit or delete sales records

### Dashboard/Reports
- Total number of customers
- Total number of products
- Total number of sales
- Total revenue earned
- Quick action buttons

## 🐛 Troubleshooting

### Backend won't start
- Make sure MySQL server is running
- Check database credentials in `db.js`
- Ensure port 5000 is not already in use

### Frontend can't connect to backend
- Make sure backend server is running
- Check if CORS is enabled in backend
- Verify API URLs are correct

### Database errors
- Make sure the SRMS database exists
- Check if tables were created correctly
- Verify MySQL user has proper permissions

## 📝 Notes for Beginners

1. **State Management**: This app uses React's `useState` hook for managing component state
2. **API Calls**: Axios is used to make HTTP requests to the backend
3. **Routing**: React Router DOM handles navigation between pages
4. **Styling**: Bootstrap 5 provides responsive design and pre-built components
5. **Database**: MySQL stores all data with proper relationships (foreign keys)

## 📄 License

This project is open source and available for educational purposes.

---

**Happy Coding! 🎉**