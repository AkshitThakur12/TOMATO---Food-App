const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { deliveryAuth } = require('../middleware/auth');

// GET /api/delivery/orders - Fetch available orders for pickup
router.get('/orders', deliveryAuth, async (req, res) => {
  try {
    const orders = await Order.find({ 
      status: 'Ready',
      deliveryPartnerId: { $exists: false }
    }).populate('chefId', 'name address');
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/delivery/orders/:id/accept - Accept a delivery
router.post('/orders/:id/accept', deliveryAuth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'Picked Up',
        deliveryPartnerId: req.user.id,
        actualDeliveryTime: new Date()
      },
      { new: true }
    );
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/delivery/orders/:id/decline - Decline a delivery
router.post('/orders/:id/decline', deliveryAuth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'Ready' }, // Reset to ready for other delivery partners
      { new: true }
    );
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/delivery/earnings - Get daily/weekly earnings
router.get('/earnings', deliveryAuth, async (req, res) => {
  try {
    const period = req.query.period || 'daily'; // daily, weekly, monthly
    
    let startDate = new Date();
    if (period === 'weekly') {
      startDate.setDate(startDate.getDate() - 7);
    } else if (period === 'monthly') {
      startDate.setMonth(startDate.getMonth() - 1);
    } else {
      startDate.setHours(0, 0, 0, 0); // Start of today
    }

    const orders = await Order.find({
      deliveryPartnerId: req.user.id,
      status: 'Delivered',
      actualDeliveryTime: { $gte: startDate }
    });

    // Calculate earnings (assuming 10% commission)
    const totalEarnings = orders.reduce((sum, order) => sum + (order.total * 0.1), 0);
    const deliveryCount = orders.length;

    res.json({
      totalEarnings,
      deliveryCount,
      period,
      orders: orders.slice(0, 10) // Last 10 deliveries
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
