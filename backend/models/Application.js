const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  photoshootId: { type: mongoose.Schema.Types.ObjectId, ref: 'Photoshoot', required: true },
  applicantProfileId: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true },
  message: { type: String, default: '' },
  requestedRole: { type: String, enum: ['photographer', 'model', ''], default: '' },
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
