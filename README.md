# ScopeCheck

Competitive analysis reports for indie hackers. $29 per report.

## Setup

1. **Stripe:** Create a product in [Stripe Dashboard](https://dashboard.stripe.com/products) with a one-time price of $29. Copy your secret key and the price ID.

2. **Configure:** Copy `.env.example` to `.env` and fill in your Stripe keys:
   ```
   cp .env.example .env
   ```

3. **Run:**
   ```
   npm install && npm start
   ```

Open `http://localhost:3000`. The form submits to Stripe Checkout. Completed orders appear in your Stripe Dashboard with the customer's brief in the payment metadata.

## Production

Set `BASE_URL` in `.env` to your production domain. Deploy anywhere that runs Node (Railway, Render, Fly.io, a VPS).

For Stripe: switch `STRIPE_SECRET_KEY` to your live key and create a live price ID.

## How Orders Work

When a customer pays, their brief (what they're building, audience, market, known competitors) is stored as metadata on the Stripe Checkout session. View it in Stripe Dashboard > Payments > click the payment > Metadata.

To get notified of new orders, set up a Stripe webhook for `checkout.session.completed` or just check your Stripe email notifications.
