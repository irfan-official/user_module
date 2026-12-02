# Customer Management System — Microservices Edition

A React + TypeScript frontend backed by four independently deployable Node.js/Express/TypeScript services. The system retains exactly two application collections: `users` and `customerInformations`.

## Architecture

![Image](/docs/mermaid-diagram.png)

- **API Gateway (3000):** Single frontend entry point; routes `/api/users`, `/api/auth`, and `/api/customers` to their owning services.
- **User Service (3001):** Owns the `users` collection and user registration. Passwords are hashed with bcrypt.
- **Auth Service (3002):** Login and `/auth/me`. It asks User Service for credential data through a protected internal endpoint; it does not access the users database directly.
- **Customer Service (3003):** Owns `customerInformations`; JWT-protected customer CRUD. Each record is scoped to its authenticated owner.
- **Frontend (5173):** Existing React interface with registration, login, and customer information forms.

Each data-owning service has its own MongoDB database (`customer_users` and `customer_records`) and owns its collection. This is logical database-per-service isolation on one MongoDB server. For production, use separate MongoDB credentials and network policies per service.

## Design patterns

### Repository Pattern

`UserRepository` and `CustomerRepository` encapsulate Mongoose persistence. Services do not call Mongoose models directly.

### Factory Pattern

`createUserService`, `createAuthService`, and `createCustomerService` construct repositories and inject them into their services.

### Dependency Injection

Service constructors receive repository dependencies. This makes business logic testable with mock repositories and avoids hard-coded database access in service classes. The factory is the composition root for the current implementation.

## Collections

### `users` (User Service only)

`_id`, `name`, `email`, `passwordHash`, `createdAt`, `updatedAt`.

### `customerInformations` (Customer Service only)

`_id`, `ownerId`, `fullName`, `email`, `phone`, `address`, `company`, `notes`, `createdAt`, `updatedAt`.

`ownerId` is the user ID from the User Service. It is a reference value, not a cross-service MongoDB populate relationship.

## Run locally

Requirements: Node.js 20+, npm, MongoDB 7+.

1. Create environment files from examples:

```bash
cp services/user-service/.env.example services/user-service/.env
cp services/auth-service/.env.example services/auth-service/.env
cp services/customer-service/.env.example services/customer-service/.env
cp services/api-gateway/.env.example services/api-gateway/.env
cp frontend/.env.example frontend/.env
```

2. Set the **same** `INTERNAL_SERVICE_KEY` in user-service and auth-service. Set the **same** `JWT_SECRET` in auth-service and customer-service. Use long random secrets.
3. Start MongoDB locally on `mongodb://127.0.0.1:27017`.
4. Install dependencies and start services:

```bash
npm run install:all
npm run dev
```

5. In another terminal:

```bash
npm run dev --prefix frontend
```

Open `http://localhost:5173`.

The gateway is `http://localhost:3000`. Health checks: `/health` on each service.

## API through gateway

| Method | Endpoint             | Description         | Auth         |
| ------ | -------------------- | ------------------- | ------------ |
| POST   | `/api/users`         | Create user         | No           |
| POST   | `/api/auth/login`    | Login               | No           |
| GET    | `/api/auth/me`       | Current user        | Bearer token |
| GET    | `/api/customers`     | List own customers  | Bearer token |
| POST   | `/api/customers`     | Create customer     | Bearer token |
| PATCH  | `/api/customers/:id` | Update own customer | Bearer token |
| DELETE | `/api/customers/:id` | Delete own customer | Bearer token |

## Notes

- The gateway forwards the original path, so service routes intentionally use `/users`, `/auth/...`, and `/customers`.
- The internal user lookup is protected by `x-internal-key`; never expose this key to the browser.
- JWT is signed by Auth Service and verified by Customer Service. Rotate secrets carefully across services.
- This is a learning/demo microservices baseline, not a production-hardened deployment. Add rate limiting, structured logs, tracing, tests, TLS, secret management, and stronger service-to-service authentication before production.
