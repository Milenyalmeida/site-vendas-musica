# Backend - Site Vendas Musica

## Quick start

1. Copy `.env.example` to `.env` and update secrets if needed.
2. Install dependencies:
   - `npm install`
3. Start the API:
   - `npm run dev`

## OAuth Google (real)

Configure:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_CALLBACK_URL` (ex: `http://localhost:4000/auth/google/callback`)

Access:

- `GET /auth/google` to start OAuth.

## Pagamentos Mercado Pago

Configure:

- `MP_ACCESS_TOKEN`
- `MP_WEBHOOK_URL`

Checkout:

- `POST /orders/checkout` with items to receive `checkoutUrl`.

Webhook:

- `POST /webhooks/mercadopago` handles payment updates.

## Docker (backend + Postgres)

From the repo root:

- `docker compose up --build`

API runs at `http://localhost:4000`.
