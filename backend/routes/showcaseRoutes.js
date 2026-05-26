const express = require('express');
const Showcase = require('../models/Showcase');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const showcases = await Showcase.find()
    .populate('photoshootId', 'title imageUrl')
    .sort({ publishedAt: -1 });
  res.json(showcases);
});

router.get('/:id', async (req, res) => {
  const showcase = await Showcase.findById(req.params.id).populate('photoshootId', 'title description imageUrl');
  if (!showcase) {
    return res.status(404).json({ message: 'Showcase not found' });
  }
  res.json(showcase);
});

router.post('/', auth, async (req, res) => {
  try {
    const showcase = await Showcase.create(req.body);
    res.status(201).json(showcase);
  } catch (error) {
    res.status(500).json({ message: 'Could not create showcase', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  const showcase = await Showcase.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(showcase);
});

router.delete('/:id', auth, async (req, res) => {
  await Showcase.findByIdAndDelete(req.params.id);
  res.json({ message: 'Showcase deleted' });
});

module.exports = router;
