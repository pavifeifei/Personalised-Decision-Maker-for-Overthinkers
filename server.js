/**
 * Decision Maker for Overthinkers — Backend
 *
 * Setup:
 *   1. npm install
 *   2. Add your MongoDB URI to .env  →  MONGO_URI=your_connection_string
 *   3. npm start
 *
 * API:
 *   POST /save                  → save a decision
 *   GET  /history/:userName     → get last 5 decisions for a user
 */

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();   // loads .env — never hardcode credentials

const app = express();
app.use(cors());
app.use(express.json());

// ── Guard: fail fast if MONGO_URI is missing ──────────────────────────────────
if (!process.env.MONGO_URI) {
  console.error('ERROR: MONGO_URI is not set. Add it to your .env file.');
  process.exit(1);
}

// ── MongoDB connection ────────────────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);   // stop the server — no point running without a database
  });

// ── Decision schema ───────────────────────────────────────────────────────────
const decisionSchema = new mongoose.Schema({
  userName:    { type: String, required: true, trim: true },
  optionA:     { type: String, required: true },
  optionB:     { type: String, required: true },
  result:      { type: String, required: true },
  mode:        { type: String, required: true },
  personality: { type: String, required: true },
  timestamp:   { type: Date,   default: Date.now }
});

const Decision = mongoose.model('Decision', decisionSchema);

// ── POST /save ────────────────────────────────────────────────────────────────
// Body: { userName, optionA, optionB, result, mode, personality }
app.post('/save', async (req, res) => {
  try {
    const { userName, optionA, optionB, result, mode, personality } = req.body;

    if (!userName || !optionA || !optionB || !result || !mode || !personality) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const decision = await Decision.create({ userName, optionA, optionB, result, mode, personality });
    console.log(`💾 Saved decision for "${userName}": ${optionA} vs ${optionB} → ${result}`);
    res.status(201).json(decision);
  } catch (err) {
    console.error('POST /save error:', err.message);
    res.status(500).json({ error: 'Failed to save decision' });
  }
});

// ── GET /history/:userName ────────────────────────────────────────────────────
// Returns last 5 decisions for the given user, newest first
app.get('/history/:userName', async (req, res) => {
  try {
    const decisions = await Decision
      .find({ userName: req.params.userName.trim() })
      .sort({ timestamp: -1 })
      .limit(5)
      .select('-__v');
    res.json(decisions);
  } catch (err) {
    console.error('GET /history error:', err.message);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
