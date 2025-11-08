const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { requireAdmin } = require('../middleware/authMiddleware');

// List products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();
    res.json(products);
  } catch {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get product
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id).lean();
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Create (Admin)
router.post('/', requireAdmin, async (req, res) => {
  try {
    const { title, description, price, image } = req.body;
    if (!title || price == null)
      return res.status(400).json({ error: 'title and price required' });
    const p = new Product({ title, description, price, image, source: 'admin' });
    await p.save();
    res.json(p);
  } catch {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update (Admin)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { title, description, price, image } = req.body;
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    if (title !== undefined) p.title = title;
    if (description !== undefined) p.description = description;
    if (price !== undefined) p.price = price;
    if (image !== undefined) p.image = image;
    p.updatedAt = new Date();
    await p.save();
    res.json(p);
  } catch {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete (Admin)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;

