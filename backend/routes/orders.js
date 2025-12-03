const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Order = require('../models/Order');
const User = require('../models/User');

// Generate unique order ID
const generateOrderId = () => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `ORD-${timestamp}-${random}`.toUpperCase();
};

// POST /api/orders/create - Create a new order
router.post('/create', protect, async (req, res) => {
    try {
        const { items, total } = req.body;
        
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: 'Items are required' });
        }

        if (!total || total <= 0) {
            return res.status(400).json({ message: 'Valid total amount is required' });
        }

        // For now, we'll assign the first available chef
        // In a real app, you'd have logic to find the best chef based on location, availability, etc.
        const availableChef = await User.findOne({ userType: 'chef', isActive: true });
        
        if (!availableChef) {
            return res.status(400).json({ message: 'No available chefs at the moment' });
        }

        const orderData = {
            orderId: generateOrderId(),
            customer: {
                name: req.user.name,
                phone: req.user.phone,
                address: 'Default Address' // In real app, this would come from customer profile
            },
            items: items,
            total: total,
            status: 'pending_chef',
            chefId: availableChef._id,
            customerId: req.user._id
        };

        const newOrder = new Order(orderData);
        const savedOrder = await newOrder.save();

        // Populate chef information for response
        await savedOrder.populate('chefId', 'name restaurantName');

        res.status(201).json({
            message: 'Order created successfully',
            order: savedOrder
        });

    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Server error while creating order' });
    }
});

// GET /api/orders/my-orders - Get customer's orders
router.get('/my-orders', protect, async (req, res) => {
    try {
        const orders = await Order.find({ customerId: req.user._id })
            .populate('chefId', 'name restaurantName')
            .populate('deliveryPartnerId', 'name')
            .sort({ orderTime: -1 });

        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ message: 'Server error while fetching orders' });
    }
});

// GET /api/orders/chef-orders - Get orders for a chef
router.get('/chef-orders', protect, async (req, res) => {
    try {
        if (req.user.userType !== 'chef') {
            return res.status(403).json({ message: 'Access denied. Chef role required.' });
        }

        const orders = await Order.find({ chefId: req.user._id })
            .populate('customerId', 'name phone')
            .populate('deliveryPartnerId', 'name')
            .sort({ orderTime: -1 });

        res.json(orders);
    } catch (error) {
        console.error('Error fetching chef orders:', error);
        res.status(500).json({ message: 'Server error while fetching orders' });
    }
});

// PUT /api/orders/:id/accept - Chef accepts an order
router.put('/:id/accept', protect, async (req, res) => {
    try {
        if (req.user.userType !== 'chef') {
            return res.status(403).json({ message: 'Access denied. Chef role required.' });
        }

        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.chefId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You can only accept your own orders' });
        }

        if (order.status !== 'pending_chef') {
            return res.status(400).json({ message: 'Order cannot be accepted in current status' });
        }

        order.status = 'accepted_chef';
        await order.save();

        res.json({ message: 'Order accepted successfully', order });
    } catch (error) {
        console.error('Error accepting order:', error);
        res.status(500).json({ message: 'Server error while accepting order' });
    }
});

// PUT /api/orders/:id/ready - Chef marks order as ready
router.put('/:id/ready', protect, async (req, res) => {
    try {
        if (req.user.userType !== 'chef') {
            return res.status(403).json({ message: 'Access denied. Chef role required.' });
        }

        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.chefId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You can only update your own orders' });
        }

        if (order.status !== 'accepted_chef') {
            return res.status(400).json({ message: 'Order must be accepted first' });
        }

        order.status = 'ready_for_pickup';
        await order.save();

        res.json({ message: 'Order marked as ready', order });
    } catch (error) {
        console.error('Error marking order as ready:', error);
        res.status(500).json({ message: 'Server error while updating order' });
    }
});

// GET /api/orders/available-deliveries - Get orders available for delivery
router.get('/available-deliveries', protect, async (req, res) => {
    try {
        if (req.user.userType !== 'delivery') {
            return res.status(403).json({ message: 'Access denied. Delivery role required.' });
        }

        const orders = await Order.find({ 
            status: 'ready_for_pickup',
            deliveryPartnerId: { $exists: false }
        })
        .populate('chefId', 'name restaurantName')
        .populate('customerId', 'name phone')
        .sort({ orderTime: -1 });

        res.json(orders);
    } catch (error) {
        console.error('Error fetching available deliveries:', error);
        res.status(500).json({ message: 'Server error while fetching deliveries' });
    }
});

// PUT /api/orders/:id/accept-delivery - Delivery partner accepts an order
router.put('/:id/accept-delivery', protect, async (req, res) => {
    try {
        if (req.user.userType !== 'delivery') {
            return res.status(403).json({ message: 'Access denied. Delivery role required.' });
        }

        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.status !== 'ready_for_pickup') {
            return res.status(400).json({ message: 'Order is not available for pickup' });
        }

        if (order.deliveryPartnerId) {
            return res.status(400).json({ message: 'Order is already assigned to another delivery partner' });
        }

        order.deliveryPartnerId = req.user._id;
        order.status = 'picked_up';
        await order.save();

        res.json({ message: 'Delivery accepted successfully', order });
    } catch (error) {
        console.error('Error accepting delivery:', error);
        res.status(500).json({ message: 'Server error while accepting delivery' });
    }
});

// PUT /api/orders/:id/delivered - Mark order as delivered
router.put('/:id/delivered', protect, async (req, res) => {
    try {
        if (req.user.userType !== 'delivery') {
            return res.status(403).json({ message: 'Access denied. Delivery role required.' });
        }

        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.deliveryPartnerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You can only update your own deliveries' });
        }

        if (order.status !== 'picked_up') {
            return res.status(400).json({ message: 'Order must be picked up first' });
        }

        order.status = 'delivered';
        order.actualDeliveryTime = new Date();
        await order.save();

        res.json({ message: 'Order delivered successfully', order });
    } catch (error) {
        console.error('Error marking order as delivered:', error);
        res.status(500).json({ message: 'Server error while updating order' });
    }
});

module.exports = router;
