const User = require('../models/User');

async function attachUser(req, res, next) {
  try {
    const username = req.header('x-username') || req.body.username || req.query.username;
    if (!username) { req.user = null; return next(); }
    const user = await User.findOne({ username }).lean();
    req.user = user || null;
    next();
  } catch (err) {
    next(err);
  }
}

function requireLogin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Login required' });
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Login required' });
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  next();
}

module.exports = { attachUser, requireLogin, requireAdmin };

