const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  from:     { type: String, enum: ['user', 'bot'], required: true },
  text:     { type: String, required: true },
  products: { type: Array, default: [] },
  time:     { type: Date, default: Date.now },
});

const chatHistorySchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  messages: [messageSchema],
}, { timestamps: true });

module.exports = mongoose.model('ChatHistory', chatHistorySchema);
