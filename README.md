# Box Surprise — Guide rapide

## Structure GitHub
```
boxsurprise/
├── netlify.toml
├── package.json
├── netlify/functions/
│   ├── config.js           ← Expose la clé publique Stripe au front
│   ├── create-payment.js   ← Box Surprise · 59€ · code 742
│   └── stripe-webhook.js
└── public/
    ├── pay.html            ← Page de paiement (rien à modifier)
    └── display.html        ← Tablette avec QR code
```

---

## Variables d'environnement Netlify

| Variable | Valeur |
|----------|--------|
| `STRIPE_PUBLISHABLE_KEY` | `pk_test_...` ou `pk_live_...` |
| `STRIPE_SECRET_KEY` | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` |

Une fois ces variables définies dans Netlify (Site settings → Environment variables), le site est entièrement fonctionnel — aucune valeur n'est à coder en dur dans le HTML.

---

## Webhook Stripe

URL : `https://VOTRE-SITE.netlify.app/api/stripe-webhook`
Événement : `payment_intent.succeeded`

---

## Carte de test Stripe

```
Numéro : 4242 4242 4242 4242
Date   : 12/26
CVV    : 123
```

---

## Configuration actuelle

- **Box** : Box Surprise
- **Prix** : 59,00 €
- **Code** : 742
