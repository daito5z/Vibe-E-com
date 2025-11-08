const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: 'username and password required' });

    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ error: 'username already exists' });

    const user = new User({ username, password, role: 'user' });
    await user.save();
    res.json({ userId: user._id, username: user.username, role: user.role });
  } catch {
    res.status(500).json({ error: 'Failed to register' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: 'username and password required' });

    const user = await User.findOne({ username });
    if (!user || user.password !== password)
      return res.status(401).json({ error: 'invalid credentials' });

    res.json({ userId: user._id, username: user.username, role: user.role });
  } catch {
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;

