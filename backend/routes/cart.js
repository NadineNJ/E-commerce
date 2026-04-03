const router = require('express').Router();
const User   = require('../models/User');
const auth   = require('../middleware/auth');

// GET /api/cart
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.cartData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/cart/add
router.post('/add', auth, async (req, res) => {
  try {
    const { itemId } = req.body;
    const user = await User.findById(req.user.id);
    user.cartData[itemId] = (user.cartData[itemId] || 0) + 1;
    user.markModified('cartData');
    await user.save();
    res.json(user.cartData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/cart/remove
router.post('/remove', auth, async (req, res) => {
  try {
    const { itemId } = req.body;
    const user = await User.findById(req.user.id);
    if (user.cartData[itemId] > 0) user.cartData[itemId] -= 1;
    user.markModified('cartData');
    await user.save();
    res.json(user.cartData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/cart  — sync full cart (on login)
router.put('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.cartData = req.body.cartData;
    user.markModified('cartData');
    await user.save();
    res.json(user.cartData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
