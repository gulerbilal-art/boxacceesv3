// netlify/functions/stripe-webhook.js

import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };

  const sig = event.headers["stripe-signature"];
  let stripeEvent;

  try {
    stripeEvent = stripe.webhooks.constructEvent(
      event.body, sig, process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return { statusCode: 400, body: `Webhook Error: ${err.message}` };
  }

  if (stripeEvent.type === "payment_intent.succeeded") {
    const pi = stripeEvent.data.object;
    const { boxCode, boxDescription, clientEmail } = pi.metadata;
    console.log(`✅ PAIEMENT — Box: ${boxDescription} | Code: ${boxCode} | Client: ${clientEmail} | Montant: ${(pi.amount / 100).toFixed(2)}€`);
  }

  return { statusCode: 200, body: JSON.stringify({ received: true }) };
};
