const express = require('express');
const Photoshoot = require('../models/Photoshoot');
const Profile = require('../models/Profile');
const auth = require('../middleware/auth');

const router = express.Router();
const allowedLookingFor = ['photographer', 'model', ''];

function cleanPhotoshootData(data) {
  return {
    ...data,
    lookingFor: allowedLookingFor.includes(data.lookingFor) ? data.lookingFor : ''
  };
}

router.get('/', async (req, res) => {
  const photoshoots = await Photoshoot.find()
    .populate('creatorProfileId', 'displayName city profileType avatarUrl')
    .populate('styleTagIds')
    .sort({ createdAt: -1 });
  res.json(photoshoots);
});

router.get('/:id', async (req, res) => {
  const photoshoot = await Photoshoot.findById(req.params.id)
    .populate('creatorProfileId', 'displayName city profileType avatarUrl bio')
    .populate('styleTagIds');

  if (!photoshoot) {
    return res.status(404).json({ message: 'Photoshoot not found' });
  }

  res.json(photoshoot);
});

router.post('/', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(400).json({ message: 'Create a profile before creating photoshoots' });
    }

    const photoshoot = await Photoshoot.create({
      ...cleanPhotoshootData(req.body),
      creatorProfileId: profile._id
    });
    res.status(201).json(photoshoot);
  } catch (error) {
    res.status(500).json({ message: 'Could not create photoshoot', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    const photoshoot = await Photoshoot.findById(req.params.id);

    if (!photoshoot) {
      return res.status(404).json({ message: 'Photoshoot not found' });
    }

    if (!profile || photoshoot.creatorProfileId.toString() !== profile._id.toString()) {
      return res.status(403).json({ message: 'Only the creator can edit this photoshoot' });
    }

    Object.assign(photoshoot, cleanPhotoshootData(req.body));
    await photoshoot.save();
    res.json(photoshoot);
  } catch (error) {
    res.status(500).json({ message: 'Could not update photoshoot', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    const photoshoot = await Photoshoot.findById(req.params.id);

    if (!photoshoot) {
      return res.status(404).json({ message: 'Photoshoot not found' });
    }

    if (!profile || photoshoot.creatorProfileId.toString() !== profile._id.toString()) {
      return res.status(403).json({ message: 'Only the creator can delete this photoshoot' });
    }

    await photoshoot.deleteOne();
    res.json({ message: 'Photoshoot deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete photoshoot', error: error.message });
  }
});

module.exports = router;
