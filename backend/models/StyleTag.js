const mongoose = require('mongoose');

const styleTagSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: '' }
});

module.exports = mongoose.model('StyleTag', styleTagSchema);
