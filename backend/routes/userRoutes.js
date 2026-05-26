const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Profile = require('../models/Profile');
const auth = require('../middleware/auth');

const router = express.Router();
const allowedRoles = ['photographer', 'model', 'both'];

router.get('/me', auth, async (req, res) => {
  res.json(req.user);
});

router.put('/me', auth, async (req, res) => {
  try {
    const updates = {
      username: req.body.username,
      email: req.body.email,
      role: allowedRoles.includes(req.body.role) ? req.body.role : undefined
    };

    Object.keys(updates).forEach((key) => updates[key] === undefined && delete updates[key]);

    if (req.body.password) {
      updates.password = await bcrypt.hash(req.body.password, 10);
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Could not update account', error: error.message });
  }
});

router.delete('/me', auth, async (req, res) => {
  try {
    await Profile.deleteOne({ userId: req.user._id });
    await User.findByIdAndDelete(req.user._id);
    res.json({ message: 'Account deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete account', error: error.message });
  }
});

module.exports = router;
