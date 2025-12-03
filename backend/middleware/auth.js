const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            
            // Debug: Check if JWT_SECRET is available
            if (!process.env.JWT_SECRET) {
                console.error('JWT_SECRET is not defined in environment variables');
                return res.status(500).json({ message: 'Server configuration error' });
            }
            
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Check if MongoDB is connected
            const isMongoConnected = mongoose.connection.readyState === 1;
            let User;
            
            if (isMongoConnected) {
                User = require('../models/User');
                req.user = await User.findById(decoded.id).select('-password');
            } else {
                // Mock user for when MongoDB is not available
                req.user = {
                    _id: decoded.id,
                    name: 'Test User',
                    email: 'test@example.com',
                    userType: decoded.userType || 'chef'
                };
            }
            
            if (!req.user) {
                return res.status(401).json({ message: 'Not authorized, user not found' });
            }
            next();

        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const chefAuth = (req, res, next) => {
    if(req.user && req.user.userType === 'chef') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Chef role required.' });
    }
};

const deliveryAuth = (req, res, next) => {
     if(req.user && req.user.userType === 'delivery') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Delivery role required.' });
    }
};

module.exports = { protect, chefAuth, deliveryAuth };
