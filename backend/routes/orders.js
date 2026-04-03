const router = require('express').Router();
const Order  = require('../models/Order');
const User   = require('../models/User');
const auth   = require('../middleware/auth');

// POST /api/orders  — place order
router.post('/', auth, async (req, res) => {
  try {
    const { items, total, shipping, paymentMethod } = req.body;
    const order = await Order.create({
      user: req.user.id,
      items,
      total,
      shipping,
      paymentMethod,
    });

    // clear cart after order
    const user = await User.findById(req.user.id);
    const emptyCart = {};
    for (let i = 1; i <= 36; i++) emptyCart[i] = 0;
    user.cartData = emptyCart;
    user.markModified('cartData');
    await user.save();

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/my  — user's orders
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders  — admin: all orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/orders/:id/status  — admin: update status
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
