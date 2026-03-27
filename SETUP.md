# Project Setup Instructions

## Overview
This is a complete full-stack website for Abu Bakar Traders cement distributor company. The project includes:

- **Frontend**: React application with Vite
- **Backend**: Express.js REST API
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT-based admin login

## System Requirements
- Node.js v14 or higher
- npm 6 or higher
- MongoDB (local or Atlas)
- Modern web browser

## Installation Steps

### 1. Clone/Download Project

```bash
cd "e:\vsCode\Cash Tracking App"
```

### 2. Install Dependencies

#### Option A: Install everything at once
```bash
npm run install-all
```

#### Option B: Install separately

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Configure Environment

Create/update `.env` file in root directory:

```
MONGODB_URI=mongodb://localhost:27017/abt-traders
NODE_ENV=development
PORT=5000
JWT_SECRET=abt_secret_key_2024
ADMIN_USERNAME=Sys.Admin
ADMIN_PASSWORD=ABT986
```

**Important**: Replace `MONGODB_URI` with your actual MongoDB connection string.

### 4. Start the Application

#### Terminal 1 - Start Backend:
```bash
cd backend
npm run dev
```
Backend will run on: `http://localhost:5000`

#### Terminal 2 - Start Frontend:
```bash
cd frontend
npm run dev
```
Frontend will run on: `http://localhost:3000`

## Default Admin Credentials

- **Username**: Sys.Admin
- **Password**: ABT986

⚠️ **Important**: Change these credentials before deploying to production!

## Features Implemented

### Customer Features
✅ Home page with company overview  
✅ Product catalog with filtering  
✅ Online cement booking system  
✅ Employee/team showcase page  
✅ Responsive design for all devices  
✅ Area selection for delivery  

### Admin Features
✅ Secure admin login  
✅ Manage products (add/edit/delete)  
✅ Manage delivery areas  
✅ View and manage bookings  
✅ Manage employee information  
✅ Update prices and quantities  

## API Documentation

See README.md for complete API documentation.

## Troubleshooting

### Port Already in Use
- Backend: Change PORT in .env file
- Frontend: Vite will auto-select another port

### MongoDB Connection Error
- Ensure MongoDB is running
- Verify connection string in .env
- For MongoDB Atlas, whitelist your IP

### Module Not Found
```bash
rm -rf node_modules
npm install
```

## File Structure

```
Abu Bakar Traders/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── admin/
│   │   ├── styles/
│   │   └── api.js
│   ├── index.html
│   └── package.json
├── .env
├── package.json
├── README.md
├── QUICKSTART.md
└── SETUP.md (this file)
```

## Next Steps

1. Add sample products via admin panel
2. Create delivery areas
3. Add employee information
4. Test booking system
5. Customize styling and branding

## Support

For issues, check:
1. Backend server is running on port 5000
2. Frontend is running on port 3000
3. MongoDB is connected
4. .env file is properly configured

---

**Ready to go!** 🎉  
Visit http://localhost:3000 to access the application.
