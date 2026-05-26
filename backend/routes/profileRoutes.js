const express = require('express');
const Profile = require('../models/Profile');
const auth = require('../middleware/auth');

const router = express.Router();
const allowedProfileTypes = ['photographer', 'model', 'both'];

function cleanProfileData(data) {
  return {
    ...data,
    profileType: allowedProfileTypes.includes(data.profileType) ? data.profileType : 'photographer'
  };
}

router.get('/', async (req, res) => {
  const profiles = await Profile.find().populate('userId', 'username role createdAt').sort({ displayName: 1 });
  res.json(profiles);
});

router.get('/me', auth, async (req, res) => {
  const profile = await Profile.findOne({ userId: req.user._id }).populate('userId', 'username email role');
  res.json(profile);
});

router.post('/', auth, async (req, res) => {
  try {
    const existingProfile = await Profile.findOne({ userId: req.user._id });
    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists. Use update instead.' });
    }

    const profile = await Profile.create({ ...cleanProfileData(req.body), userId: req.user._id });
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Could not create profile', error: error.message });
  }
});

router.put('/me', auth, async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user._id },
      cleanProfileData(req.body),
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Could not update profile', error: error.message });
  }
});

router.delete('/me', auth, async (req, res) => {
  await Profile.deleteOne({ userId: req.user._id });
  res.json({ message: 'Profile deleted' });
});

module.exports = router;
