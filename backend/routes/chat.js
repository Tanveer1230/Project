const express = require('express');
const Session = require('../models/Session');
const jwt = require('jsonwebtoken');
const axios = require('axios');

const router = express.Router();

// Auth middleware
const auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).send({ error: 'no token' });
  const token = header.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = payload.id;
    next();
  } catch (e) {
    return res.status(401).send({ error: 'invalid token' });
  }
};

// Get all sessions for the user
router.get('/sessions', auth, async (req, res) => {
  const sessions = await Session.find({ user: req.userId });
  res.send(sessions);
});

// Create new session
router.post('/sessions', auth, async (req, res) => {
  const { sessionId } = req.body;
  const sess = new Session({ user: req.userId, sessionId, messages: [] });
  await sess.save();
  res.send(sess);
});

// Get single session
router.get('/sessions/:sessionId', auth, async (req, res) => {
  const { sessionId } = req.params;
  const sess = await Session.findOne({ user: req.userId, sessionId });
  if (!sess) return res.status(404).send({ error: 'not found' });
  res.send(sess);
});

// Add message manually
router.post('/sessions/:sessionId/messages', auth, async (req, res) => {
  const { sessionId } = req.params;
  const { sender, text, timestamp } = req.body;
  const sess = await Session.findOne({ user: req.userId, sessionId });
  if (!sess) return res.status(404).send({ error: 'not found' });
  sess.messages.push({ sender, text, timestamp });
  await sess.save();
  res.send(sess);
});

// Send message to Rasa and save history
router.post('/sendMessage', auth, async (req, res) => {
  const { sessionId, message } = req.body;

  let sess = await Session.findOne({ user: req.userId, sessionId });
  if (!sess) {
    sess = new Session({ user: req.userId, sessionId, messages: [] });
  }

  // Save user message
  const userMsg = { sender: 'user', text: message, timestamp: new Date().toISOString() };
  sess.messages.push(userMsg);
  await sess.save();

  try {
    // Send message to Rasa REST webhook
    const botRes = await axios.post('http://localhost:5005/webhooks/rest/webhook', {
      sender: sessionId,
      message
    });

    // Collect bot responses and save
    const botText = botRes.data.map(r => r.text).join(' ');
    const botMsg = { sender: 'bot', text: botText, timestamp: new Date().toISOString() };
    sess.messages.push(botMsg);
    await sess.save();

    res.send({ botText });
  } catch (e) {
    console.error('Rasa error:', e);
    res.status(500).send({ error: 'bot error' });
  }
});

module.exports = router;