# 🏢 Ogle: Organization Management System

A production-grade multi-tenant organization management backend built with **Node.js**, **Express**, **TypeScript**, and **Drizzle ORM**.

---

## 📖 Documentation

- **Swagger UI**: Available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- **Postman Collection**: Import `postman_collection.json` from the `docs/postman` directory.

---

## 🛠 Tech Stack

- **Runtime**: Node.js (TypeScript)
- **Framework**: Express.js
- **ORM**: Drizzle ORM (PostgreSQL)
- **Validation**: Zod
- **Infrastructure**: Docker Compose (Postgres)
- **Database**: PostgreSQL 15

---

## 🚀 Getting Started

### 1. Prerequisites

- [Docker & Docker Compose](https://www.docker.com/)
- [Node.js v18+](https://nodejs.org/)

### 2. Standard Installation

```bash
# Install dependencies
npm install

# Start infrastructure (Postgres)

docker-compose up -d
# Postgres: localhost:5433

# Push the schema to the database
npm run db:push
```

### 3. Run Development Server

```bash
npm run dev
```

---

## Project Structure

```text
src/
├── db/            # Schema definitions & DB connection
├── middleware/    # Validation & Error handling
├── modules/       # Domain-driven modules
│   ├── users/        # User CRUD
│   ├── organizations/# Org management
│   └── memberships/  # Multi-tenant logic (Join Table)
├── types/         # Global shared Enums and Interfaces
└── index.ts       # Application entry point
```

---

## �️ Database Design

The architecture centers on a **Many-to-Many** relationship between Users and Organizations, managed via a high-performance join table with indexed role capacities.

```typescript
// src/db/schema.ts
export const memberships = pgTable('memberships', {
  userId: uuid('user_id').references(() => users.id),
  organizationId: uuid('organization_id').references(() => organizations.id),
  role: userRoleEnum('role').default('MEMBER').notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.organizationId] }),
}));
```

---

## 🛰 API Reference

### 👤 Users

- `GET /api/users` - Fetch all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Fetch user details
- `DELETE /api/users/:id` - Remove user

### 🏢 Organizations

- `GET /api/organizations` - List all workspaces
- `POST /api/organizations` - Create a workspace
- `GET /api/organizations/:id/members` - View workspace roster

### 🔗 Memberships (Multi-Tenancy)

- `POST /api/memberships` - Link user to org with a specific role
- `PATCH /api/memberships` - Update a user's role/capacity
- `GET /api/memberships/user/:userId` - List all orgs a user belongs to
- `DELETE /api/memberships` - Remove user from an organization

---

## 🛡️ Senior Standards

- **Strict TypeScript**: Compiled with `Node16` resolution and strict mode.
- **Anti-BOLA Ready**: Service layer is structured to support ownership checks.
- **Idempotency**: Schema constraints prevent duplicate membership entries.
- **Standardized Responses**: Every API call returns a consistent JSON shape:

  ```json
  {
    "success": true,
    "data": { ... },
    "message": "Action completed successfully"
  }
  ```

---

## 📜 Available Scripts

- `npm run dev`: Start development server with hot-reloading.
- `npm run build`: Compile TypeScript to JavaScript.
- `npm run start`: Run the production build.
- `npm run db:push`: Directly push schema changes to the database.
- `npm run db:generate`: Generate migration files.
