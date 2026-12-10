# Dishly - Food Delivery Web Application

A full stack food ordering website built with the MERN stack. Users can browse the menu, search dishes, add items to the cart and place orders. An admin panel lets the owner add food items and manage order status.

## Features
- Menu with category filter and search
- Cart with `+` / `-` quantity buttons and live count in the navbar, saved for logged in users
- Order summary and checkout form with validation
- Login and signup with JWT
- Admin panel: add food with image, view all orders, update order status
- Payments: Stripe (test mode) and Cash on Delivery
 

### User side
- Home page with hero section and menu highlights
- Menu page with category filter (default view shows all dishes)
- Search page to find dishes by name or category
- Add to cart with `+` / `-` quantity buttons, cart count in the navbar
- Cart page with item list, remove option and order summary (subtotal, delivery fee, total)
- Place order page with delivery details form and validation
- Login and signup with JWT authentication

### Admin panel
- Add new food item with image upload
- View all orders (paid and unpaid)
- Update order status: Food Processing, Out of Delivery, Delivered

### Payments
- Stripe (test mode) for card payments
- Cash on Delivery option

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, React Router, Context API, Tailwind CSS, Axios, React Icons |
| Admin | React.js, Tailwind CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JSON Web Token (JWT), bcrypt |
| File upload | Multer |
| Payments | Stripe |

## Project Structure

```
Dishly/
├── frontend/     # Customer website (React + Vite)
├── admin/        # Admin panel (React + Vite)
└── backend/      # Express server, MongoDB models, routes
```

## Getting Started

### Prerequisites
- Node.js (v18 or above)
- A MongoDB Atlas account (free M0 cluster works)
- A Stripe account (test mode keys)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_test_secret_key
```

Start the server:

```bash
npm run dev
```

The API runs on `http://localhost:4000`.

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The website runs on `http://localhost:5173`.

### 4. Admin panel setup

```bash
cd admin
npm install
npm run dev
```

Vite will print the local URL in the terminal.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/food/add` | Add a new food item (with image) |
| GET | `/api/food/list` | Get all food items |
| GET | `/api/order/orderList` | Get all orders (admin) |
| POST | `/api/order/status` | Update the status of an order |

Uploaded food images are served from `/images`.

## Environment Variables

Never commit your `.env` file. Add it to `.gitignore`:

```
node_modules
.env
dist
```

## Future Improvements
- Stripe webhooks for reliable payment status
- Ratings and reviews for dishes
- Live order tracking
- Coupon codes and discounts

## Author

Made by Sanjana Prajapati
