// Sample Data for Abu Bakar Traders Database
// Import this data to your MongoDB to get started with sample content

// PRODUCTS
db.products.insertMany([
  {
    name: "Portland Cement Type I",
    description: "High quality Portland cement suitable for all types of construction work",
    category: "Portland Cement",
    price: 450,
    quantity: 500,
    unit: "50kg",
    features: ["High strength", "Durable", "Cost-effective", "Quick setting"],
    image: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Ordinary Portland Cement",
    description: "General purpose cement for concrete and masonry construction",
    category: "Ordinary Cement",
    price: 400,
    quantity: 700,
    unit: "50kg",
    features: ["General purpose", "Economical", "Long shelf life"],
    image: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "White Cement",
    description: "Premium white cement for decorative and architectural applications",
    category: "White Cement",
    price: 800,
    quantity: 200,
    unit: "50kg",
    features: ["Bright white color", "Aesthetic appeal", "Premium quality"],
    image: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Pozzolanic Cement",
    description: "Eco-friendly cement with volcanic ash for sustainable construction",
    category: "Pozzolanic Cement",
    price: 420,
    quantity: 400,
    unit: "50kg",
    features: ["Eco-friendly", "Lower heat of hydration", "Durable"],
    image: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Bulk Portland Cement",
    description: "Large quantity Portland cement for industrial projects",
    category: "Portland Cement",
    price: 400,
    quantity: 1000,
    unit: "ton",
    features: ["Bulk supply", "Industrial grade", "Reliable quality"],
    image: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// DELIVERY AREAS
db.areas.insertMany([
  {
    name: "Downtown Karachi",
    description: "Central business district and surrounding areas",
    deliveryFee: 100,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "North Karachi",
    description: "Northern parts of Karachi including residential areas",
    deliveryFee: 150,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "South Karachi",
    description: "Southern coastal residential and commercial zones",
    deliveryFee: 120,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "East Karachi",
    description: "Industrial and residential areas in eastern parts",
    deliveryFee: 130,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "West Karachi",
    description: "Western suburbs and nearby areas",
    deliveryFee: 140,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// EMPLOYEES
db.employees.insertMany([
  {
    name: "Abu Bakar",
    position: "Founder & Managing Director",
    department: "Management",
    email: "founder@abtraderscement.com",
    phone: "+92-300-1234567",
    bio: "With over 20 years of experience in cement distribution, Abu Bakar leads the company with vision and dedication.",
    image: null,
    joinDate: new Date("2000-01-01"),
    createdAt: new Date()
  },
  {
    name: "Ahmed Khan",
    position: "Operations Manager",
    department: "Operations",
    email: "ahmed@abtraderscement.com",
    phone: "+92-300-2345678",
    bio: "Manages all day-to-day operations and ensures smooth business processes.",
    image: null,
    joinDate: new Date("2015-03-15"),
    createdAt: new Date()
  },
  {
    name: "Fatima Ali",
    position: "Sales Manager",
    department: "Sales",
    email: "fatima@abtraderscement.com",
    phone: "+92-300-3456789",
    bio: "Leads our sales team and maintains relationships with key clients.",
    image: null,
    joinDate: new Date("2016-06-20"),
    createdAt: new Date()
  },
  {
    name: "Muhammad Hassan",
    position: "Logistics Coordinator",
    department: "Logistics",
    email: "hassan@abtraderscement.com",
    phone: "+92-300-4567890",
    bio: "Ensures timely and safe delivery of cement products to all customers.",
    image: null,
    joinDate: new Date("2018-09-10"),
    createdAt: new Date()
  },
  {
    name: "Saira Malik",
    position: "Customer Service Head",
    department: "Customer Service",
    email: "saira@abtraderscement.com",
    phone: "+92-300-5678901",
    bio: "Provides excellent customer support and handles all client inquiries.",
    image: null,
    joinDate: new Date("2017-11-25"),
    createdAt: new Date()
  },
  {
    name: "Ali Raza",
    position: "Finance Manager",
    department: "Finance",
    email: "ali@abtraderscement.com",
    phone: "+92-300-6789012",
    bio: "Manages all financial operations and ensures proper accounting.",
    image: null,
    joinDate: new Date("2019-01-30"),
    createdAt: new Date()
  }
]);

// USERS (Admin)
// Note: Password is automatically hashed by the application
// To create admin user, use the login endpoint:
// POST /api/auth/login with username: "Sys.Admin" and password: "ABT986"
// This will automatically create the user if it doesn't exist

// INSTRUCTIONS FOR IMPORTING DATA
/*
1. Open MongoDB Compass or use mongosh (MongoDB Shell)
2. Connect to your database: mongodb://localhost:27017/abt-traders
3. Paste the above commands to create sample data

OR

Use the admin panel to manually create:
- Products
- Delivery Areas
- Employees

Start fresh and test the application!
*/
