// netlify/functions/config.js
// Exposes the Stripe publishable key (safe to share) so the front-end
// doesn't need it hard-coded in source.

const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type":                 "application/json",
};

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers: CORS, body: "" };

  return {
    statusCode: 200,
    headers: CORS,
    body: JSON.stringify({
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY || "",
    }),
  };
};
