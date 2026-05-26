const express = require('express');
const StyleTag = require('../models/StyleTag');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const tags = await StyleTag.find().sort({ name: 1 });
  res.json(tags);
});

router.post('/', auth, async (req, res) => {
  try {
    const tag = await StyleTag.create(req.body);
    res.status(201).json(tag);
  } catch (error) {
    res.status(500).json({ message: 'Could not create style tag', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  const tag = await StyleTag.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(tag);
});

router.delete('/:id', auth, async (req, res) => {
  await StyleTag.findByIdAndDelete(req.params.id);
  res.json({ message: 'Style tag deleted' });
});

module.exports = router;
