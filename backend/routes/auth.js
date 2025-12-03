const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Register new user
router.post('/register', async (req, res) => {
    try {
        const { name, email, phone, password, userType, restaurantName } = req.body;

        if (!name || !email || !password || !userType || !phone) {
            return res.status(400).json({ message: "Please fill all required fields." });
        }

        const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            return res.status(400).json({ message: "User with this email or phone number already exists." });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            phone,
            password: hashedPassword,
            userType,
            restaurantName: userType === 'chef' ? restaurantName : undefined,
        });

        const savedUser = await newUser.save();
        
        res.status(201).json({ 
            message: "User registered successfully!", 
            userId: savedUser._id 
        });

    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: "Server error during registration." });
    }
});

// Login user
router.post('/login', async (req, res) => {
    try {
        const { emailOrPhone, password } = req.body;

        if (!emailOrPhone || !password) {
            return res.status(400).json({ message: "Please provide credentials." });
        }
        
        const user = await User.findOne({ 
            $or: [{ email: emailOrPhone }, { phone: emailOrPhone }] 
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        if (!user.isActive) {
            return res.status(403).json({ message: "Account is deactivated." });
        }
        
        user.lastLogin = new Date();
        await user.save();

        // Debug: Check if JWT_SECRET is available
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not defined in environment variables');
            return res.status(500).json({ message: 'Server configuration error' });
        }
        
        const token = jwt.sign(
            { id: user._id, userType: user.userType },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                userType: user.userType,
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error during login." });
    }
});

// Get current user profile
router.get('/profile', protect, (req, res) => {
    // The user object is attached to req.user by the protect middleware
    res.json(req.user);
});

module.exports = router;

