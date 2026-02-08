# Ramani Bajaj - Official Bajaj Auto Dealership Platform

## Project Overview

Ramani Bajaj is a production-ready, enterprise-grade dealership platform developed for Ramani Bajaj, an authorized Bajaj Auto dealer in Gondia, Maharashtra. The platform enables customers to browse the scooter catalog, book test rides, complete purchases online via Razorpay, and manage their accounts. Administrators can manage inventory, orders, test rides, and view analytics through a dedicated dashboard.

## Business Context

Ramani Bajaj operates as an authorized Bajaj Auto dealership in Gondia, Maharashtra. This platform serves as the official digital presence and transaction engine for the dealership, supporting both customer-facing e-commerce and internal operational management. The system is designed to scale across multiple branches and maintain compliance with Bajaj Auto corporate IT standards.

## Tech Stack

### Frontend
- React 18 with TypeScript (strict mode)
- Vite (build tooling)
- Tailwind CSS (custom Bajaj Auto theme)
- React Router (with lazy loading)
- Axios (API layer with interceptors)
- React Hook Form + Zod (validation)
- Framer Motion (animations)
- React Hot Toast (notifications)

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT (access + refresh tokens)
- bcrypt (password hashing)
- Razorpay (payment gateway)
- Cloudinary (image storage)
- Nodemailer (email)
- Helmet (security headers)
- express-rate-limit (rate limiting)

## Features

### User Features
- User registration and login with email verification flow
- Browse scooter catalog with filters and search
- Scooter detail pages with image gallery
- Online purchase via Razorpay payment gateway
- Test ride booking system
- User dashboard (orders, test rides, wishlist)
- PDF invoice generation and download
- Profile management
- Forgot password and reset password flow

### Admin Features
- Separate admin authentication
- Admin dashboard with revenue and sales analytics
- Scooter management (CRUD operations)
- Image upload via Cloudinary
- Order management and status updates
- Test ride approval workflow
- User management
- Role-based access control (RBAC)

### Technical Features
- JWT authentication with HTTP-only cookie support
- Refresh token rotation and auto-login
- Route-level code splitting (lazy loading)
- Protected routes (user and admin)
- Centralized API service layer
- Standardized API response format
- Error boundaries and skeleton loaders
- Accessibility (ARIA labels, keyboard navigation)
- SEO-ready meta tags
- Dark/Light mode support (brand-safe)

## Authentication Flow

1. **Registration**: User provides name, email, phone, password. Password is hashed with bcrypt. Access and refresh tokens are generated. Tokens are sent via HTTP-only cookies and response body (for Bearer header fallback).

2. **Login**: User provides email and password. Server validates credentials, generates tokens, sets HTTP-only cookies, and returns user data with access token.

3. **Admin Login**: Admin authenticates via /api/auth/admin/login. Separate cookie namespace (adminAccessToken) is used. Access token is also returned in response for API calls.

4. **Refresh Token**: When access token expires (401), client calls /api/auth/refresh with refresh token (from cookie or body). Server validates refresh token, issues new access and refresh tokens, updates cookies.

5. **Auto-Login**: On app load, if access token exists, client calls /api/auth/me to fetch current user. On 401, refresh flow is attempted automatically via Axios interceptor.

6. **Logout**: Client calls /api/auth/logout. Server clears refresh token from user record and clears all auth cookies.

## Payment Flow (Razorpay)

1. User proceeds to checkout and selects scooter with shipping details.
2. Client requests order creation from server. Server creates Order with status `pending` and payment status `pending`.
3. Server creates Razorpay order via Razorpay API and returns order ID and amount.
4. Client initializes Razorpay checkout modal with key, order ID, amount, and handler.
5. User completes payment in Razorpay modal.
6. Client sends payment verification (razorpay_order_id, razorpay_payment_id, razorpay_signature) to server.
7. Server verifies signature, updates Order payment status to `completed`, creates Payment record.
8. Server generates invoice PDF and sends confirmation email.
9. Order status is updated to `confirmed`.

## Folder Structure

```
ramani-bajaj-dealership/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/         # Base UI primitives (Button, Input, Modal, Skeleton)
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── AdminRoute.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── contexts/       # React context (AuthContext)
│   │   ├── layouts/        # Layout components
│   │   │   ├── PublicLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   └── DashboardLayout.tsx
│   │   ├── lib/            # Utilities and API client
│   │   │   ├── api.ts      # Axios instance with interceptors
│   │   │   ├── utils.ts
│   │   │   └── services/
│   │   ├── pages/          # Route pages
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── ...
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
├── server/                 # Express backend
│   ├── config/             # Database, Razorpay, Cloudinary config
│   ├── controllers/        # Request handlers
│   ├── middlewares/        # Auth, error handling
│   ├── models/             # Mongoose schemas (User, Scooter, Order, Payment, TestRide)
│   ├── routes/             # API route definitions
│   ├── utils/              # Helpers (tokens, email, logger, response)
│   ├── scripts/            # Seed scripts
│   └── index.js            # Entry point
├── .env.example
├── .eslintrc.cjs
├── .prettierrc
└── README.md
```

## Environment Variables Setup

### Server (server/.env)

Create `server/.env` from `server/.env.example`:

| Variable | Description | Example |
|----------|-------------|---------|
| NODE_ENV | Environment (development/production) | development |
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/ramani-bajaj |
| JWT_SECRET | Access token secret (min 32 chars) | your-secret |
| JWT_REFRESH_SECRET | Refresh token secret | your-refresh-secret |
| FRONTEND_URL | Frontend URL for CORS and email links | http://localhost:5173 |
| RAZORPAY_KEY_ID | Razorpay API key ID | rzp_xxx |
| RAZORPAY_KEY_SECRET | Razorpay API secret | xxx |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name | xxx |
| CLOUDINARY_API_KEY | Cloudinary API key | xxx |
| CLOUDINARY_API_SECRET | Cloudinary API secret | xxx |
| EMAIL_HOST | SMTP host | smtp.gmail.com |
| EMAIL_PORT | SMTP port | 587 |
| EMAIL_USER | SMTP username | your@gmail.com |
| EMAIL_PASS | SMTP app password | xxx |
| RATE_LIMIT_MAX | Max requests per 15 min per IP | 100 |

### Client (client/.env.local)

Create `client/.env.local` from `client/.env.example`:

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | API base URL | http://localhost:5000/api |
| VITE_RAZORPAY_KEY_ID | Razorpay key for checkout (public) | rzp_xxx |

## Local Development Setup

1. **Prerequisites**: Node.js 18+, MongoDB (local or Atlas), Git.

2. **Clone and install**:
   ```bash
   git clone <repository-url>
   cd ramani-bajaj-dealership
   npm run install:all
   ```

3. **Configure environment**:
   - Copy `server/.env.example` to `server/.env`
   - Copy `client/.env.example` to `client/.env.local`
   - Fill in values for MongoDB, JWT secrets, Razorpay, Cloudinary, Email.

4. **Seed database** (optional, creates admin and sample data):
   ```bash
   cd server
   npm run seed
   ```
   Default admin: `admin@ramanibajaj.com` / `admin123` (change in production).

5. **Run development servers**:
   ```bash
   npm run dev
   ```
   - Backend: http://localhost:5000
   - Frontend: http://localhost:5173

6. **Lint and format**:
   ```bash
   npm run lint
   npm run format:check
   ```

## Deployment Notes

- **Frontend**: Build with `npm run build` (in client). Deploy `client/dist` to static hosting (Vercel, Netlify, S3 + CloudFront).
- **Backend**: Deploy to Node.js host (Railway, Render, AWS EC2, DigitalOcean). Set `NODE_ENV=production`. Use process manager (PM2).
- **Database**: Use MongoDB Atlas for production. Configure VPC peering or IP whitelist as needed.
- **Environment**: All secrets must be set in production environment. Do not commit `.env` files.
- **CORS**: Set `FRONTEND_URL` to production frontend URL.
- **Cookies**: Ensure `secure: true` and correct `sameSite` for production. Use HTTPS.

## Security Considerations

- Passwords hashed with bcrypt (12 rounds).
- JWT access tokens short-lived; refresh tokens stored server-side and rotated.
- HTTP-only cookies for tokens where supported.
- Helmet for security headers.
- Rate limiting on API routes.
- Input validation via express-validator.
- Razorpay signature verification for payment callbacks.
- Admin routes protected by role middleware.
- Sensitive data excluded from API responses (e.g., password, refreshToken).

## Future Enhancements Roadmap

- Multi-branch support: Branch entity, branch-specific inventory and orders.
- SMS notifications for order status and test ride reminders.
- Inventory alerts and low-stock notifications.
- Advanced analytics: Sales trends, popular models, conversion rates.
- Customer reviews and ratings for scooters.
- Finance/EMI calculator integration.
- Appointment scheduling for service and repairs.
- Mobile app (React Native) for customers and field staff.

---

## Next Steps

### What to Build Next

1. **Product Catalog Enhancement**: Add advanced filters (price range, mileage, engine type), comparison tool, and configurable variants (color, accessories).

2. **Order Management**: Implement order tracking, shipment integration, and automated status emails/SMS at each stage.

3. **Admin Analytics**: Expand dashboard with charts (Recharts), export to CSV/PDF, and date-range filters for reports.

4. **Multi-Branch Module**: Introduce `Branch` model, branch selector in admin, and branch-specific dashboards. Route orders and test rides by branch.

5. **Service and After-Sales**: Add service booking, spare parts catalog, and warranty tracking.

### Module Prioritization

1. Order tracking and notifications (high impact, moderate effort).
2. Admin analytics expansion (high value for operations).
3. Multi-branch support (enables scaling).
4. Service module (differentiator for dealerships).

### How to Test

- **Unit tests**: Add Vitest for frontend, Jest for server. Test utilities, API service, and auth flow.
- **Integration tests**: Test API endpoints with Supertest. Seed test database, run requests, assert responses.
- **E2E tests**: Use Playwright or Cypress for critical flows (login, checkout, admin dashboard).
- **Manual testing**: Verify Razorpay in test mode, email delivery, and PDF generation.

### How to Deploy

1. Build frontend: `cd client && npm run build`
2. Deploy `client/dist` to static host. Configure rewrite rules for SPA (e.g., all routes to `index.html`).
3. Deploy server to Node.js host. Set `NODE_ENV=production` and all env vars.
4. Point `VITE_API_URL` (or equivalent) to production API URL in frontend build.
5. Configure MongoDB Atlas connection string and network access.
6. Enable HTTPS for both frontend and backend.
7. Monitor logs and set up error tracking (e.g., Sentry).

### How to Scale to Multi-Branch

1. Create `Branch` model with name, address, contact, region, and status.
2. Add `branch` reference to `Scooter`, `Order`, and `TestRide` models.
3. Add branch selector in admin UI. Filter scooters, orders, and test rides by branch.
4. Create branch-level dashboards with branch-specific KPIs.
5. Optionally: Add branch-specific user roles (e.g., branch manager) and route admins to their branch.
6. Seed branches via migration script. Update existing records with default branch.

---

© 2024 Ramani Bajaj. All rights reserved.
