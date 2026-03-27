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

## 9) Deploy (Netlify + Render + Supabase)

Arquitetura recomendada:
- Frontend (React): Netlify
- Backend (Node.js/Express): Render Web Service
- Banco PostgreSQL: Supabase

### 9.1) Supabase (banco)

1. Crie um projeto no Supabase.
2. Em Settings > Database, copie:
  - Host
  - Port
  - Database name
  - User
  - Password
  - URI de conexao (opcional, se quiser usar `DATABASE_URL`)
3. Mantenha SSL habilitado no backend (`DB_SSL=true`).

### 9.2) Render (backend)

1. Suba este repositorio no GitHub.
2. No Render, crie um Web Service apontando para a pasta `backend`.
3. Configure:
  - Build Command: `npm install`
  - Start Command: `npm start`
4. Defina as variaveis de ambiente no Render:
  - `PORT=4000` (opcional; o Render injeta automaticamente)
  - Banco (escolha uma forma):
    - Forma A (recomendada): `DATABASE_URL=<url do Supabase>`
    - Forma B: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
  - SSL:
    - `DB_SSL=true`
    - `DB_SSL_REJECT_UNAUTHORIZED=false`
  - Auth:
    - `JWT_SECRET=<valor forte>`
    - `OWNER_EMAILS=<emails separados por virgula>`
    - `FRONTEND_URL=http://localhost:3000,https://SEU-SITE.netlify.app`
  - Mercado Pago:
    - `MP_ACCESS_TOKEN=<token>`
    - `MP_WEBHOOK_URL=https://SEU-BACKEND.onrender.com/webhooks/mercadopago`
5. Deploy e teste o healthcheck:
  - `https://SEU-BACKEND.onrender.com/health`

### 9.3) Netlify (frontend)

1. No Netlify, conecte o mesmo repositorio.
2. Build settings:
  - Base directory: vazio (raiz)
  - Build command: `npm run build`
  - Publish directory: `build`
3. Variavel de ambiente:
  - `REACT_APP_API_URL=https://SEU-BACKEND.onrender.com`
4. Deploy e acesse seu dominio `*.netlify.app`.

## 10) Testar local mesmo apos deploy

Voce pode manter deploy em producao e testar local sem conflito.

### 10.1) Rodar tudo local (frontend + backend + banco local)

1. Frontend local: `.env` na raiz com:
  - `REACT_APP_API_URL=http://localhost:4000`
2. Backend local: `backend/.env` com banco local (docker ou postgres local):
  - `DB_HOST=localhost`
  - `DB_PORT=5433` (se usar docker-compose deste projeto)
  - `DB_NAME=site_vendas_musica`
  - `DB_USER=postgres`
  - `DB_PASSWORD=postgres`
  - `FRONTEND_URL=http://localhost:3000,https://SEU-SITE.netlify.app`
3. Suba:
  - `docker compose up -d postgres`
  - backend: `cd backend && npm run dev`
  - frontend: `npm start`

### 10.2) Frontend local batendo no backend de producao

Na raiz, coloque:
- `REACT_APP_API_URL=https://SEU-BACKEND.onrender.com`

E rode apenas o frontend (`npm start`).

### 10.3) Backend local batendo no Supabase

No `backend/.env` local, use as credenciais do Supabase:
- `DATABASE_URL=<url do supabase>`
- `DB_SSL=true`
- `DB_SSL_REJECT_UNAUTHORIZED=false`

Assim voce consegue debugar backend local usando o mesmo banco remoto.

## 11) CORS para local + producao

O backend ja aceita multiplas origens em `FRONTEND_URL` separadas por virgula.

Exemplo:
- `FRONTEND_URL=http://localhost:3000,https://SEU-SITE.netlify.app`

Isso permite testar local e producao sem alterar codigo.
