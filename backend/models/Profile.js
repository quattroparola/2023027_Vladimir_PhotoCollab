const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  displayName: { type: String, required: true },
  bio: { type: String, default: '' },
  city: { type: String, default: '' },
  profileType: { type: String, enum: ['photographer', 'model', 'both'], default: 'photographer' },
  avatarUrl: { type: String, default: '' },
  experienceLevel: { type: String, default: 'Beginner' },
  portfolioLinks: [{ type: String }],
  socialLinks: [{ type: String }]
});

module.exports = mongoose.model('Profile', profileSchema);
