const express = require('express');
const Application = require('../models/Application');
const Profile = require('../models/Profile');
const auth = require('../middleware/auth');

const router = express.Router();
const allowedRequestedRoles = ['photographer', 'model'];

router.get('/', auth, async (req, res) => {
  const applications = await Application.find()
    .populate('photoshootId', 'title status date imageUrl')
    .populate('applicantProfileId', 'displayName city profileType avatarUrl')
    .sort({ createdAt: -1 });
  res.json(applications);
});

router.post('/', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(400).json({ message: 'Create a profile before applying' });
    }

    const application = await Application.create({
      photoshootId: req.body.photoshootId,
      applicantProfileId: profile._id,
      message: req.body.message,
      requestedRole: allowedRequestedRoles.includes(req.body.requestedRole) ? req.body.requestedRole : 'model',
      status: req.body.status || 'Pending'
    });
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Could not create application', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.requestedRole && !allowedRequestedRoles.includes(updates.requestedRole)) {
      updates.requestedRole = 'model';
    }
    const application = await Application.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Could not update application', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  await Application.findByIdAndDelete(req.params.id);
  res.json({ message: 'Application deleted' });
});

module.exports = router;
