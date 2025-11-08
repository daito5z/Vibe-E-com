const express = require('express');
const router = express.Router();
const Receipt = require('../models/Receipt');
const User = require('../models/User');
const { requireAdmin } = require('../middleware/authMiddleware');

/**
 * GET /api/receipts?username=...
 * returns receipts for a user
 */
router.get('/', async (req, res) => {
  try {
    const username = req.header('x-username') || req.query.username || req.body.username;
    if (!username) return res.status(400).json({ error: 'username required' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'user not found' });

    const receipts = await Receipt.find({ userId: user._id }).sort({ timestamp: -1 }).lean();
    res.json(receipts);
  } catch (err) {
    console.error('GET /api/receipts error', err);
    res.status(500).json({ error: 'Failed to fetch receipts' });
  }
});

/**
 * GET /api/receipts/all  (admin only)
 * optional query: ?username=<username> to filter
 */
router.get('/all', requireAdmin, async (req, res) => {
  try {
    const { username } = req.query;
    let filter = {};
    if (username) {
      const user = await User.findOne({ username });
      if (user) filter.userId = user._id;
      else filter.userId = null; // will return empty
    }
    const receipts = await Receipt.find(filter).populate('userId', 'username').sort({ timestamp: -1 }).lean();
    res.json(receipts);
  } catch (err) {
    console.error('GET /api/receipts/all error', err);
    res.status(500).json({ error: 'Failed to fetch all receipts' });
  }
});

module.exports = router;

