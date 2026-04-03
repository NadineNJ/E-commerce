const router      = require('express').Router();
const ChatHistory = require('../models/ChatHistory');
const auth        = require('../middleware/auth');

// GET /api/chat  — load history
router.get('/', auth, async (req, res) => {
  try {
    const history = await ChatHistory.findOne({ user: req.user.id });
    res.json(history ? history.messages : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/chat  — append messages
router.post('/', auth, async (req, res) => {
  try {
    const { messages } = req.body;
    const history = await ChatHistory.findOneAndUpdate(
      { user: req.user.id },
      { $push: { messages: { $each: messages } } },
      { upsert: true, new: true }
    );
    res.json(history.messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/chat  — clear / new conversation
router.delete('/', auth, async (req, res) => {
  try {
    await ChatHistory.findOneAndUpdate(
      { user: req.user.id },
      { messages: [] },
      { upsert: true }
    );
    res.json({ message: 'Conversation réinitialisée' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
