const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const router = express.Router();

// signup
router.post('/signup', async (req, res) => {
  const { username, password, name, email } = req.body;
  if (!username || !password || !name || !email) return res.status(400).send({ error: 'missing credentials' });
  try {
    const existing = await User.findOne({ $or: [{ username }, { email }] });
    if (existing) return res.status(409).send({ error: 'user or email exists' });
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ username, passwordHash: hash, name, email });
    await user.save();
    const token = jwt.sign({ id: user._id, username: user.username, name: user.name, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.send({ token, username: user.username, name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'server error' });
  }
});

// login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).send({ error: 'missing credentials' });
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(401).send({ error: 'invalid credentials' });
    const valid = await user.verifyPassword(password);
    if (!valid) return res.status(401).send({ error: 'invalid credentials' });
    const token = jwt.sign({ id: user._id, username: user.username, name: user.name, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.send({ token, username: user.username, name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'server error' });
  }
});

module.exports = router;
