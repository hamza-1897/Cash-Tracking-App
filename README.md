# Abu Bakar Traders - Cement Distributor Website

A full-stack web application for Abu Bakar Traders cement distribution company built with React, Express.js, and MongoDB.

## Project Structure

### Frontend (React)
- **Location**: `/frontend`
- **Port**: 3000
- **Technology**: React, Vite, Axios

#### Features
- Home page with company information
- Product catalog with filtering
- Online booking system
- Employee/Team showcase
- Admin authentication and dashboard
- Responsive design

#### Pages
- `/` - Home page with company overview
- `/products` - Product listing and details
- `/book` - Online booking form
- `/employees` - Team members page
- `/admin/login` - Admin login page
- `/admin/dashboard` - Admin dashboard
- `/admin/products` - Manage products
- `/admin/areas` - Manage delivery areas
- `/admin/bookings` - View and manage bookings
- `/admin/employees` - Manage team members

### Backend (Express.js)
- **Location**: `/backend`
- **Port**: 5000
- **Technology**: Express.js, MongoDB, Mongoose, JWT

#### API Endpoints

**Authentication**
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify token

**Products** (admin routes require authentication)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

**Bookings** (admin routes require authentication)
- `POST /api/bookings` - Create booking (public)
- `GET /api/bookings` - Get all bookings (admin only)
- `GET /api/bookings/:id` - Get single booking (admin only)
- `PUT /api/bookings/:id` - Update booking (admin only)
- `DELETE /api/bookings/:id` - Delete booking (admin only)

**Delivery Areas**
- `GET /api/areas/active` - Get active areas (public)
- `GET /api/areas` - Get all areas (admin only)
- `GET /api/areas/:id` - Get single area (admin only)
- `POST /api/areas` - Create area (admin only)
- `PUT /api/areas/:id` - Update area (admin only)
- `DELETE /api/areas/:id` - Delete area (admin only)

**Employees**
- `GET /api/employees` - Get all employees (public)
- `GET /api/employees/:id` - Get single employee (public)
- `POST /api/employees` - Create employee (admin only)
- `PUT /api/employees/:id` - Update employee (admin only)
- `DELETE /api/employees/:id` - Delete employee (admin only)

## Database Setup

### MongoDB Collections

**Users**
- Username, password (hashed), role

**Products**
- Name, description, category, price, quantity, unit, image, features

**Bookings**
- Customer details, selected products, delivery area, total price, status, notes

**Areas**
- Name, description, delivery fee, active status

**Employees**
- Name, position, department, email, phone, image, bio

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

Application will run on `http://localhost:3000`

## Environment Variables

Create `.env` file in the root directory:

```
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
PORT=5000
JWT_SECRET=your_secret_key
ADMIN_USERNAME=Sys.Admin
ADMIN_PASSWORD=ABT986
```

## Admin Credentials

- **Username**: Sys.Admin
- **Password**: ABT986

## Features

### Customer Features
- Browse company information
- View all cement products with details
- Filter products by category
- Book cement orders online
- View employee/team information
- Responsive mobile interface

### Admin Features
- Secure login with JWT authentication
- Manage products (add, edit, delete)
  - Set prices and quantities
  - Add product images and features
- Manage delivery areas
  - Add/edit service areas
  - Set delivery fees
  - Enable/disable areas
- View and manage bookings
  - Update booking status
  - Track customer orders
- Manage employee information
  - Add/edit team members
  - Manage employee details

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Axios
- Vite
- CSS3

### Backend
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

## Security

- Admin authentication with JWT tokens
- Password hashing with bcryptjs
- Protected admin routes
- CORS enabled for frontend communication

## Project Completion

The complete application is ready to use. To deploy:

1. Replace MongoDB connection string with your actual database
2. Build the frontend: `npm run build`
3. Deploy backend to a server
4. Deploy frontend to a CDN or hosting service

## Support

For issues or questions, contact Abu Bakar Traders administration.

---

**Created**: March 2026  
**Version**: 1.0.0
