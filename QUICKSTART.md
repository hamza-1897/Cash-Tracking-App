# QUICK START GUIDE - Abu Bakar Traders Website

## Prerequisites
- Node.js (v14+)
- MongoDB (running locally or MongoDB Atlas)
- Git (optional)

## Step 1: Set Up MongoDB

### Option A: Local MongoDB
- Install MongoDB on your system
- Make sure MongoDB service is running
- Default connection: `mongodb://localhost:27017/abt-traders`

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` file with your connection string

## Step 2: Configure Environment

1. Update the `.env` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/abt-traders
NODE_ENV=development
PORT=5000
JWT_SECRET=abt_secret_key_2024
ADMIN_USERNAME=Sys.Admin
ADMIN_PASSWORD=ABT986
```

Replace `MONGODB_URI` with your actual database connection string.

## Step 3: Start Backend Server

```bash
cd backend
npm install
npm run dev
```

Backend will start on: **http://localhost:5000**

Check health: **http://localhost:5000/api/health**

## Step 4: Start Frontend Application

In a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

Frontend will start on: **http://localhost:3000**

## Step 5: Access the Application

### Customer Portal
- **Home**: http://localhost:3000/
- **Products**: http://localhost:3000/products
- **Book Order**: http://localhost:3000/book
- **Team**: http://localhost:3000/employees

### Admin Portal
- **Login**: http://localhost:3000/admin/login
- **Credentials**:
  - Username: `Sys.Admin`
  - Password: `ABT986`

## API Testing

### Using cURL or Postman

**1. Admin Login**
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "username": "Sys.Admin",
  "password": "ABT986"
}
```

**2. Create Product** (use token from login)
```bash
POST http://localhost:5000/api/products
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "name": "Portland Cement",
  "description": "High quality Portland cement",
  "category": "Portland Cement",
  "price": 500,
  "quantity": 100,
  "unit": "50kg",
  "features": ["High strength", "Durability", "Cost-effective"]
}
```

**3. Get All Products**
```bash
GET http://localhost:5000/api/products
```

**4. Create Delivery Area** (admin only, use token)
```bash
POST http://localhost:5000/api/areas
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "name": "Downtown",
  "description": "Central business area",
  "deliveryFee": 100,
  "isActive": true
}
```

**5. Create Booking** (public)
```bash
POST http://localhost:5000/api/bookings
Content-Type: application/json

{
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "+92-300-1234567",
  "address": "123 Main Street",
  "city": "Karachi",
  "deliveryArea": "AREA_ID_HERE",
  "products": [
    {
      "productId": "PRODUCT_ID_HERE",
      "quantity": 5,
      "price": 500
    }
  ],
  "totalPrice": 2500,
  "notes": "Please deliver before 5 PM"
}
```

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Check if port 5000 is available
- Check `.env` file configuration

### Frontend won't run
- Clear `node_modules`: `rm -rf node_modules && npm install`
- Check if port 3000 is available
- Clear browser cache

### Can't login to admin
- Check credentials: `Sys.Admin` / `ABT986`
- Make sure backend is running
- Check MongoDB connection

### Database not connecting
- Verify MongoDB is running
- Check connection string in `.env`
- For Atlas, ensure IP is whitelisted

## Project Structure

```
.
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Authentication, etc.
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── admin/       # Admin pages
│   │   ├── styles/      # CSS files
│   │   ├── api.js       # API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/          # Static files
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .env                 # Environment variables
├── README.md
└── .gitignore
```

## Next Steps

1. **Add Sample Data**: Use admin panel to add:
   - Cement products
   - Delivery areas
   - Employee information

2. **Customize**: 
   - Update company details in Home page
   - Add company logo/images
   - Customize colors and branding

3. **Deploy**:
   - Deploy backend to Heroku, AWS, or your server
   - Deploy frontend to Vercel, Netlify, or similar

## Default Admin User

The admin user is automatically created on first login attempt:
- **Username**: Sys.Admin
- **Password**: ABT986

Change these credentials in `.env` before deploying to production!

---

Happy coding! 🚀
