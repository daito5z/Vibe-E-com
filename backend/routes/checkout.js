const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Receipt = require('../models/Receipt');
const Product = require('../models/Product');
const User = require('../models/User');

/**
 * POST /api/checkout
 * body: { username, name?, email? }
 * Creates a receipt from the user's cart and clears the cart.
 */
router.post('/', async (req, res) => {
  try {
    const { username, name, email } = req.body;
    if (!username) return res.status(400).json({ error: 'username required' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const items = await CartItem.find({ userId: user._id }).populate('productId').lean();
    if (!items.length) return res.status(400).json({ error: 'cart empty' });

    const receiptItems = items.map(it => {
      const p = it.productId || {};
      const subtotal = (p.price || 0) * it.qty;
      return { productId: p._id, title: p.title, price: p.price, qty: it.qty, subtotal };
    });

    const total = receiptItems.reduce((s, it) => s + it.subtotal, 0);

    const receipt = new Receipt({
      userId: user._id,
      items: receiptItems,
      total,
      name: name || user.username,
      email
    });

    await receipt.save();

    // Clear user's cart
    await CartItem.deleteMany({ userId: user._id });

    res.json({ receipt });
  } catch (err) {
    console.error('POST /api/checkout error', err);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

module.exports = router;

