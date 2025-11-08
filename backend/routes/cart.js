const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const User = require('../models/User');

/**
 * GET /api/cart?username=...
 * or header x-username
 */
router.get('/', async (req, res) => {
  try {
    const username = req.header('x-username') || req.query.username || req.body.username;
    if (!username) return res.status(400).json({ error: 'username required' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const items = await CartItem.find({ userId: user._id }).populate('productId').lean();
    let total = 0;
    const mapped = items.map(it => {
      const prod = it.productId || {};
      const subtotal = (prod.price || 0) * it.qty;
      total += subtotal;
      return { id: it._id, productId: prod._id, title: prod.title, price: prod.price, qty: it.qty, subtotal };
    });

    res.json({ items: mapped, total });
  } catch (err) {
    console.error('GET /api/cart error', err);
    res.status(500).json({ error: 'Failed to get cart' });
  }
});

/**
 * POST /api/cart
 * body: { username, productId, qty }
 */
router.post('/', async (req, res) => {
  try {
    const { username, productId, qty } = req.body;
    if (!username || !productId || qty == null) return res.status(400).json({ error: 'username, productId, qty required' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'product not found' });

    let item = await CartItem.findOne({ userId: user._id, productId: product._id });
    if (item) {
      item.qty = item.qty + Number(qty);
      await item.save();
    } else {
      item = new CartItem({ userId: user._id, productId: product._id, qty: Number(qty) });
      await item.save();
    }

    res.json({ success: true });
  } catch (err) {
    console.error('POST /api/cart error', err);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

/**
 * POST /api/cart/:id
 * update qty: body { username, qty }
 * if qty <= 0 -> delete
 */
router.post('/:id', async (req, res) => {
  try {
    const { username, qty } = req.body;
    if (!username || qty == null) return res.status(400).json({ error: 'username and qty required' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const item = await CartItem.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'cart item not found' });
    if (!item.userId.equals(user._id)) return res.status(403).json({ error: 'forbidden' });

    if (Number(qty) <= 0) {
      await item.deleteOne();
      return res.json({ success: true });
    }

    item.qty = Number(qty);
    await item.save();
    res.json({ success: true });
  } catch (err) {
    console.error('POST /api/cart/:id error', err);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

/**
 * DELETE /api/cart/:id?username=...
 */
router.delete('/:id', async (req, res) => {
  try {
    const username = req.header('x-username') || req.query.username || req.body.username;
    if (!username) return res.status(400).json({ error: 'username required' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const item = await CartItem.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'cart item not found' });
    if (!item.userId.equals(user._id)) return res.status(403).json({ error: 'forbidden' });

    await item.deleteOne();
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/cart/:id error', err);
    res.status(500).json({ error: 'Failed to delete cart item' });
  }
});

module.exports = router;

