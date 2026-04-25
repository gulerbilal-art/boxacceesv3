# Box Surprise — Guide rapide

## Structure GitHub
```
boxsurprise/
├── netlify.toml
├── package.json
├── netlify/functions/
│   ├── create-payment.js   ← Box Surprise · 59€ · code 742
│   └── stripe-webhook.js
└── public/
    ├── pay.html            ← ⚙️  2 valeurs à remplir
    └── display.html        ← Tablette avec QR code
```

---

## 2 valeurs à remplir dans pay.html

```js
const STRIPE_PK   = "pk_test_...";              // Clé publique Stripe
const NETLIFY_URL = "https://xxx.netlify.app";  // Votre URL Netlify
```

---

## Variables d'environnement Netlify

| Variable | Valeur |
|----------|--------|
| `STRIPE_SECRET_KEY` | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` |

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
