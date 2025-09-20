const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
// const stripe = require('stripe')('sk_test_yourkey'); // Uncomment and add your Stripe key
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET = 'supersecret'; // Use env var in production

app.use(bodyParser.json());

// --- User Authentication (JWT) ---
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // Dummy user check (replace with DB lookup)
  if (username === 'user' && password === 'pass') {
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    return res.json({ token });
  }
  res.status(401).json({ error: 'Invalid credentials' });
});

// --- Payment Integration (Stripe Placeholder) ---
app.post('/api/pay', (req, res) => {
  // Placeholder for payment logic
  // const { amount, token } = req.body;
  // stripe.charges.create({ ... })
  res.json({ status: 'Payment processed (placeholder)' });
});

// --- Real-time Odds API Integration (Placeholder) ---
app.get('/api/odds', async (req, res) => {
  try {
    // Replace with real odds API call
    // const response = await axios.get('https://api.the-odds-api.com/v4/sports/...');
    res.json({ odds: 'Sample odds data' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch odds' });
  }
});

// --- Prediction Endpoint (Dummy) ---
app.post('/api/predict', (req, res) => {
  // Placeholder for prediction logic
  res.json({ prediction: '2-1', confidence: 0.85 });
});

app.get('/', (req, res) => {
  res.send('Betting Prediction API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
