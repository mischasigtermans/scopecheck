require('dotenv').config();
const express = require('express');
const Stripe = require('stripe');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname), {
  extensions: ['html']
}));

app.post('/create-checkout-session', async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('STRIPE_SECRET_KEY is not set');
    return res.status(500).send('Payment is not configured. Set STRIPE_SECRET_KEY in .env');
  }

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
  const { email, building, audience, market, competitors } = req.body;

  if (!email || !building || !audience || !market) {
    return res.status(400).send('Missing required fields. Go back and fill in all required fields.');
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [{
        price: process.env.STRIPE_PRICE_ID,
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `${BASE_URL}/success`,
      cancel_url: `${BASE_URL}/cancel`,
      metadata: {
        email,
        building: building.substring(0, 500),
        audience: audience.substring(0, 500),
        market: market.substring(0, 500),
        competitors: (competitors || '').substring(0, 500),
      },
    });

    res.redirect(303, session.url);
  } catch (err) {
    console.error('Stripe error:', err.message);
    res.status(500).send('Something went wrong creating your checkout session. Please try again.');
  }
});

app.listen(PORT, () => {
  console.log(`ScopeCheck running at ${BASE_URL}`);
});
