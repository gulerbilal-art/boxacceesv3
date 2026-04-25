// netlify/functions/create-payment.js

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const BOXES = {
  "box-surprise": {
    amount:      5900,         // 59,00 €
    description: "Box Surprise",
    code:        "742",
  },
};

const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type":                 "application/json",
};

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers: CORS, body: "" };
  if (event.httpMethod !== "POST")   return { statusCode: 405, headers: CORS, body: JSON.stringify({ error: "Method Not Allowed" }) };

  try {
    const { boxId, email, previewOnly } = JSON.parse(event.body || "{}");
    const box = BOXES[boxId];

    if (!box) return {
      statusCode: 400, headers: CORS,
      body: JSON.stringify({ error: `Box "${boxId}" introuvable.` }),
    };

    if (previewOnly) return {
      statusCode: 200, headers: CORS,
      body: JSON.stringify({ amount: box.amount, description: box.description }),
    };

    if (!email) return { statusCode: 400, headers: CORS, body: JSON.stringify({ error: "Email requis" }) };

    const pi = await stripe.paymentIntents.create({
      amount:        box.amount,
      currency:      "eur",
      receipt_email: email,
      description:   box.description,
      metadata: {
        boxId,
        boxCode:        box.code,
        boxDescription: box.description,
        clientEmail:    email,
      },
      automatic_payment_methods: { enabled: true },
    });

    return {
      statusCode: 200, headers: CORS,
      body: JSON.stringify({
        clientSecret: pi.client_secret,
        amount:       box.amount,
        description:  box.description,
        code:         box.code,
      }),
    };

  } catch (err) {
    console.error("create-payment error:", err);
    return { statusCode: 500, headers: CORS, body: JSON.stringify({ error: err.message }) };
  }
};
