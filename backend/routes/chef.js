const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { chefAuth } = require('../middleware/auth');

// GET /api/chef/orders - Fetch all orders for a chef
router.get('/orders', chefAuth, async (req, res) => {
  try {
    const orders = await Order.find({ chefId: req.user.id })
      .sort({ orderTime: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/chef/orders/:id/accept - Accept an order
router.post('/orders/:id/accept', chefAuth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'Accepted' },
      { new: true }
    );
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/chef/orders/:id/decline - Decline an order
router.post('/orders/:id/decline', chefAuth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'Declined' },
      { new: true }
    );
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/chef/analytics - Get sales data and reviews
router.get('/analytics', chefAuth, async (req, res) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7); // Last 7 days

    const orders = await Order.find({
      chefId: req.user.id,
      orderTime: { $gte: startDate },
      status: { $in: ['Delivered', 'Ready'] }
    });

    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const orderCount = orders.length;

    res.json({
      totalSales,
      orderCount,
      orders: orders.slice(0, 10) // Last 10 orders
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
