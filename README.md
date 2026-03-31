# FullStarShop

FullStarShop is a full-stack shop application built with:

- Node.js + Express on the backend
- MongoDB with Mongoose
- React + Vite on the frontend
- TanStack Query for product data fetching and cache updates

The current scope includes the product catalog, cart flow, admin product management, and backend user/auth endpoints. Frontend user flows and automated tests are intentionally out of scope for now.

## Project Structure

```text
.
|-- client/              # React + Vite frontend
|-- controllers/         # Express controllers
|-- DB/                  # MongoDB connection
|-- middlewares/         # Auth middleware
|-- models/              # Mongoose models
|-- services/            # Business logic
|-- index.js             # Express entry point
|-- products.json        # Product seed/reset source
```

## Environment Variables

Create these files before running locally:

- `.env` in the project root
- `client/.env` in the frontend

Server variables:

```env
MONGO_URI=mongodb://127.0.0.1:27017/FullStarShop
PORT=5000
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES=7d
```

Client variables:

```env
VITE_API_BASE=/api
```

Use the included `.env.example` files as templates.

## Local Development

Install dependencies:

```bash
npm install
cd client
npm install
```

Run the backend from the project root:

```bash
npm run dev
```

Run the frontend in a separate terminal:

```bash
cd client
npm run dev
```

Local URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

Vite proxies `/api` requests to the backend during development.

## Production Build

Build the frontend from the project root:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

In production, Express serves the built frontend from `client/dist` and keeps the API under `/api`.

## Render Deployment Plan

This project is prepared to run as a single Render Web Service:

1. Render installs backend dependencies in the root project.
2. Render builds the frontend with `npm --prefix client run build`.
3. Render starts the Express server with `npm start`.
4. Express serves both the API and the built React app.

Recommended Render settings:

- Runtime: `Node`
- Build Command: `npm install && npm --prefix client install && npm run build`
- Start Command: `npm start`

Required Render environment variables:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES`

Notes:

- Do not set `PORT` manually in Render unless needed. Render injects it automatically.
- The current local `MONGO_URI` must be replaced with a hosted MongoDB connection string for deployment, typically MongoDB Atlas.

## Available API Routes

Products:

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/resetProducts`

Users/Auth backend:

- `POST /api/users`
- `POST /api/users/bulk`
- `POST /api/users/login`
- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `DELETE /api/users`
- `POST /api/users/:id/changePassword`

Some user routes require a bearer token through the `Authorization` header.

## Current Limitations

- No automated tests are set up yet.
- Frontend user/auth pages are not part of the current completion target.
- The GitHub repository is already connected; deployment configuration still needs to be completed in the hosting platform.
