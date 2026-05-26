const mongoose = require('mongoose');

const photoshootSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  creatorProfileId: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true },
  date: { type: Date },
  status: { type: String, default: 'Open' },
  lookingFor: { type: String, enum: ['photographer', 'model', ''], default: '' },
  moodDescription: { type: String, default: '' },
  location: {
    city: { type: String, default: '' },
    areaHint: { type: String, default: '' },
    locationType: { type: String, default: '' },
    publicDescription: { type: String, default: '' },
    privateAddress: { type: String, default: '' },
    visibility: { type: String, default: 'Public' }
  },
  styleTagIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'StyleTag' }],
  imageUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Photoshoot', photoshootSchema);
