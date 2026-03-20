# Site Vendas Musica

Projeto full-stack com:
- frontend em React
- backend em Node.js + Express + Sequelize
- PostgreSQL
- autenticacao local com login/cadastro (email e senha)
- checkout Mercado Pago
- painel de owner para publicar produtos

## 1) Requisitos

- Node.js 20+
- npm
- Docker Desktop (opcional)

## 2) Estrutura

- frontend: pasta raiz
- backend API: pasta `backend`
- banco: PostgreSQL

## 3) Configurar variaveis

### Frontend

1. Copie `.env.example` para `.env` na raiz.
2. Ajuste:
   - `REACT_APP_API_URL=http://localhost:4000`

### Backend

1. Copie `backend/.env.example` para `backend/.env`.
2. Configure:

- Banco:
  - `DB_HOST`
  - `DB_PORT`
  - `DB_NAME`
  - `DB_USER`
  - `DB_PASSWORD`
- Auth:
  - `JWT_SECRET`
  - `OWNER_EMAILS` (emails que podem acessar o painel owner)
  - `FRONTEND_URL`
- Pagamento:
  - `MP_ACCESS_TOKEN`
  - `MP_WEBHOOK_URL`

## 4) Subir banco e backend

### Opcao A: Docker

Na raiz:

- `docker compose up --build`

Servicos:
- Postgres em `localhost:5433`
- API em `http://localhost:4000`

### Opcao B: backend local

No backend:

- `cd backend`
- `npm install`
- `npm run dev`

## 5) Subir frontend

Na raiz:

- `npm install`
- `npm start`

Frontend em `http://localhost:3000`.

## 6) Fluxo completo

1. Acesse `http://localhost:3000/login`.
2. Use **Fazer login** ou **Criar cadastro**.
3. Se o email estiver em `OWNER_EMAILS`, o usuario entra como owner.
4. Owner pode criar produto em `/musico/novo`.
5. Produto publicado aparece no marketplace.
6. Cliente adiciona ao carrinho e paga via Mercado Pago.

## 7) Tabelas criadas automaticamente

Com `sequelize.sync()`, o backend cria as tabelas necessarias para autenticacao:
- `users`
- `user_credentials`

E as tabelas de dominio:
- `products`, `product_images`
- `orders`, `order_items`, `payments`

## 8) Endpoints principais

- Auth:
  - `POST /auth/register`
  - `POST /auth/login`
  - `GET /auth/me`
- Produtos:
  - `GET /products`
  - `GET /products/:id`
  - `GET /products/admin/all` (owner)
  - `POST /products` (owner)
  - `POST /products/:id/images` (owner)
- Pedidos:
  - `POST /orders/checkout`
- Webhook:
  - `POST /webhooks/mercadopago`
