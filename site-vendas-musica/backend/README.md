# Backend - Site Vendas Musica

API Node.js/Express com:
- autenticacao local (email + senha) com JWT
- Sequelize + PostgreSQL
- checkout Mercado Pago

## Rodar local

1. Copie `.env.example` para `.env`.
2. Instale dependencias:
   - `npm install`
3. Rode em desenvolvimento:
   - `npm run dev`

API padrao: `http://localhost:4000`

## Variaveis obrigatorias

- `PORT`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET`
- `OWNER_EMAILS`
- `FRONTEND_URL`
- `MP_ACCESS_TOKEN`
- `MP_WEBHOOK_URL`

## Tabelas de autenticacao

Com `sequelize.sync()`, o backend cria automaticamente:
- `users`
- `user_credentials`

`user_credentials` armazena hash de senha e se relaciona 1:1 com `users`.

## Regras de permissao

- Usuario autenticado recebe JWT.
- Se o email estiver em `OWNER_EMAILS`, o usuario ganha role `owner`.
- Somente `owner` consegue criar/editar/deletar produtos.

## Endpoints

### Auth

- `POST /auth/register`
  - cria conta com `name`, `email`, `password`
- `POST /auth/login`
  - entra com `email`, `password`
- `GET /auth/me`
  - retorna usuario atual via token

### Produtos

- `GET /products`
- `GET /products/:id`
- `GET /products/admin/all` (owner)
- `POST /products` (owner)
- `PUT /products/:id` (owner do proprio produto)
- `DELETE /products/:id` (owner do proprio produto)
- `POST /products/:id/images` (owner do proprio produto)

### Pedidos

- `POST /orders/checkout`

### Webhook

- `POST /webhooks/mercadopago`

## Docker

Na raiz do projeto:

- `docker compose up --build`

Servicos:
- Postgres: `localhost:5433`
- Backend: `localhost:4000`

## Dicas

- Se o checkout falhar, valide `MP_ACCESS_TOKEN` e `FRONTEND_URL`.
- Para webhook local, use URL publica (ngrok/cloudflared) em `MP_WEBHOOK_URL`.
