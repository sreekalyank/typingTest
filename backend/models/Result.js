const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  name: String,
  sampleText: String,
  typedText: String,
  wpm: Number,
  accuracy: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Result', resultSchema);
