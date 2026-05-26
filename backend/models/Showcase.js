const mongoose = require('mongoose');

const showcaseSchema = new mongoose.Schema({
  photoshootId: { type: mongoose.Schema.Types.ObjectId, ref: 'Photoshoot', required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  coverImageUrl: { type: String, default: '' },
  imageUrls: [{ type: String }],
  credits: { type: String, default: '' },
  isPublic: { type: Boolean, default: true },
  publishedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Showcase', showcaseSchema);
