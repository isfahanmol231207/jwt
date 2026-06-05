const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { generateResponse } = require('../controllers/aiController');

// ✅ all logged-in users
router.get('/free-model', protect, allowRoles('user', 'admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: `Welcome! Yeh Free AI Model hai.`,
    user: req.user,
  });
});

// ✅ only premium aand admin
router.post('/premium-model', protect, allowRoles('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: `Yeh Premium AI Model hai.`,
    user: req.user,
  });
});

// ✅ only admin
router.delete('/purge-cache', protect, allowRoles('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: `Cache purge ho gaya!`,
    user: req.user,
  });
});

// ✅ Original route
router.post('/prompt', protect, allowRoles('user', 'admin'), generateResponse);

module.exports = router;