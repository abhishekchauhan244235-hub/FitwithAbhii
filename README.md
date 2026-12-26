# Fit With Abhi

Fit With Abhi combines an interactive exercise and workout platform with a supplement and gym-gear storefront. The frontend is React + Vite with responsive CSS; the API is Express, MongoDB, and Mongoose.

## Features

- Interactive muscle map, workout generator, exercise library, workout plans, and fitness calculators.
- Email/password authentication with bcrypt-hashed passwords and JWT sessions.
- Searchable and filterable product catalog with live flavor, size, price, and stock selections.
- Guest and signed-in shopping carts, automatic BOGO gifts, coupon validation, and stock-aware checkout.
- UPI, Card, and Cash on Delivery order selection; order history for signed-in accounts.
- Goal-based workout recommendations and account-synced saved plans.

## Setup

Requirements: Node.js 18+ and MongoDB. Copy `backend/.env.example` to `backend/.env`. This is the only local `.env` file; both the backend and Vite load it.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/fitwithabhi
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
JWT_SECRET=use-a-long-random-secret
JWT_EXPIRES_IN=7d
VITE_API_URL=/api
```

Install all workspace dependencies and seed the catalog:

```bash
npm install
npm run seed
```

Start the backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`). The Vite proxy forwards `/api` requests to `http://localhost:5000`.
For a separately hosted backend, set `VITE_API_URL` in `backend/.env` to its origin or API base URL (for example, `https://api.example.com` or `https://api.example.com/api`). The frontend adds `/api` when it is missing; if unset, it uses the same-origin `/api` route.

## Vercel deployment

The root `vercel.json` configures Vercel Services for the Express backend and Vite frontend. Requests under `/api/` go to the backend; all other paths go to the frontend. The frontend uses `/api` by default, so keep `VITE_API_URL` unset or set it to `/api` in Vercel.

Configure these project environment variables in Vercel:

- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN` (optional; defaults to `7d`)
- `CORS_ORIGIN` (the allowed frontend origins; include `https://fitwithabhii-git-main-abhishek-3820.vercel.app`, `https://fitwithabhii-90zcog70z-abhishek-3820.vercel.app`, and `https://fitwithabhii.vercel.app`)

## Render deployment

Keep local secrets in the ignored `backend/.env`; do not commit it. On Render, configure environment variables in the service dashboard instead:

- Backend web service: set `MONGODB_URI`, `JWT_SECRET`, and `CORS_ORIGIN` (include the deployed frontend origin). Render provides `PORT`; `JWT_EXPIRES_IN` is optional.
- Frontend static site: set `VITE_API_URL` to the backend API URL, such as `https://your-backend.onrender.com/api`, in the frontend build service's environment. Vite reads it at build time.

## API

Versioned routes are mounted at `/api/v1`:

- `POST /auth/signup`, `POST /auth/login`, `GET /auth/me`
- `GET /shop/products`, `GET /shop/products/:slug`
- `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:itemId`, `DELETE /cart/items/:itemId`, `POST /cart/apply-coupon`
- `POST /orders/checkout`, `GET /orders`, `GET /orders/:id`
- `GET /workouts/recommendations`, `GET /workouts`, `POST /workouts`

`/api/auth` and the other unversioned `/api` mounts remain available for the existing fitness frontend client.

## Checkout notes

Checkout updates inventory, creates the order, and clears the cart inside a MongoDB transaction. Use a replica set (including a single-node local replica set) for checkout; standalone MongoDB instances do not support transactions. Payment method selection is recorded in the order, but charging a card or UPI payment requires a payment provider account and is intentionally not simulated by this app.

The coupon `ABHI20` applies 20% off orders of ₹1,500 or more. `CREATINE15` applies 15% off eligible orders of ₹800 or more that include creatine. Free shipping starts at ₹2,500 after discounts.
