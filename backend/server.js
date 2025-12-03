require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

console.log(process.env);

// Debug: Check if environment variables are loaded
console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ? 'Yes' : 'No');
console.log('MONGO_URI loaded:', process.env.MONGO_URI ? 'Yes' : 'No');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- Database Connection ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/tomatoDB';

console.log('Connecting to MongoDB:', MONGO_URI);

mongoose.connect(MONGO_URI)
  .then(() => console.log("Successfully connected to MongoDB."))
  .catch(err => {
    console.error("Database connection error:", err);
    process.exit(1); // Exit the application on connection failure
  });

// Import routes
const authRoutes = require('./routes/auth');
const chefRoutes = require('./routes/chef');
const deliveryRoutes = require('./routes/delivery');
const aiRoutes = require('./routes/ai');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');

// --- API Routes ---
app.get('/', (req, res) => {
    res.json({ message: "Welcome to the Tomato Backend API." });
});

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/chef', chefRoutes);
app.use('/api/delivery', deliveryRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

