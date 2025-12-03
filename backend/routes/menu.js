const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const mongoose = require('mongoose');

// Mock menu data
const mockMenuItems = [
    {
        _id: '1',
        name: 'Shahi Paneer',
        description: 'Rich and creamy paneer curry with aromatic spices',
        price: 350,
        category: 'Main Course'
    },
    {
        _id: '2',
        name: 'Chicken Biryani',
        description: 'Fragrant rice dish with tender chicken and spices',
        price: 450,
        category: 'Main Course'
    }
];

// Get all menu items
router.get('/', protect, async (req, res) => {
    try {
        console.log('Menu API called by user:', req.user.userType);
        const isMongoConnected = mongoose.connection.readyState === 1;
        console.log('MongoDB connected:', isMongoConnected);
        
        if (isMongoConnected) {
            // Use MongoDB if connected
            const MenuItem = require('../models/MenuItem');
            const User = require('../models/User');
            
            // If user is a chef, show only their items; if customer, show all items
            let query = {};
            if (req.user.userType === 'chef') {
                query = { user: req.user._id };
                console.log('Chef query:', query);
            } else {
                console.log('Customer query - showing all items');
            }
            
            const menuItems = await MenuItem.find(query).populate('user', 'name restaurantName');
            console.log('Found menu items:', menuItems.length);
            res.json(menuItems);
        } else {
            // Use mock data
            console.log('Using mock data');
            res.json(mockMenuItems);
        }
    } catch (error) {
        console.error('Error fetching menu items:', error);
        res.status(500).json({ message: 'Error fetching menu items' });
    }
});

// Add new menu item
router.post('/', protect, async (req, res) => {
    try {
        // Only chefs can add menu items
        if (req.user.userType !== 'chef') {
            return res.status(403).json({ message: 'Only chefs can add menu items' });
        }

        const { name, description, price, category } = req.body;
        
        if (!name || !description || !price || !category) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const isMongoConnected = mongoose.connection.readyState === 1;
        
        if (isMongoConnected) {
            // Use MongoDB if connected
            const MenuItem = require('../models/MenuItem');
            const newItem = new MenuItem({ 
                name, 
                description, 
                price, 
                category,
                user: req.user._id  // Add the user ID from the authenticated user
            });
            const savedItem = await newItem.save();
            res.status(201).json(savedItem);
        } else {
            // Use mock data
            const newItem = {
                _id: Date.now().toString(),
                name,
                description,
                price,
                category
            };
            mockMenuItems.push(newItem);
            res.status(201).json(newItem);
        }
    } catch (error) {
        console.error('Error adding menu item:', error);
        res.status(500).json({ message: 'Error adding menu item' });
    }
});

// Delete menu item
router.delete('/:id', protect, async (req, res) => {
    try {
        const { id } = req.params;
        const isMongoConnected = mongoose.connection.readyState === 1;
        
        if (isMongoConnected) {
            // Use MongoDB if connected
            const MenuItem = require('../models/MenuItem');
            const deletedItem = await MenuItem.findOneAndDelete({ _id: id, user: req.user._id });
            if (!deletedItem) {
                return res.status(404).json({ message: 'Menu item not found' });
            }
            res.json({ message: 'Menu item deleted successfully' });
        } else {
            // Use mock data
            const index = mockMenuItems.findIndex(item => item._id === id);
            if (index === -1) {
                return res.status(404).json({ message: 'Menu item not found' });
            }
            mockMenuItems.splice(index, 1);
            res.json({ message: 'Menu item deleted successfully' });
        }
    } catch (error) {
        console.error('Error deleting menu item:', error);
        res.status(500).json({ message: 'Error deleting menu item' });
    }
});

module.exports = router;


