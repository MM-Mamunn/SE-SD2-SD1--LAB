# Backend Development Guidelines & Agent Instructions

This document defines the architecture standards, coding rules, and skill references for developing inside the `backend` directory. AI coding agents working on this backend must adhere to these instructions.

---

## 1. Project & Stack Overview

- **Runtime:** Node.js (ES Modules, `"type": "module"`)
- **Web Framework:** Express.js 5.x (`express`)
- **Database:** PostgreSQL (via `pg` connection pool)
- **ORM / Query Builder:** Drizzle ORM (`drizzle-orm`, `drizzle-kit`)
- **Authentication & Security:** `jsonwebtoken` (JWT bearer tokens) & `bcrypt` (password hashing)
- **Environment Management:** `dotenv` (`.env`)

---

## 2. Layered Architecture & Directory Structure

Follow the established three-layer architecture strictly. Keep boundaries clear and never mix responsibilities:

```
Backend/
├── index.js                  # Application entry point, server setup, top-level routes
├── db.js                     # PostgreSQL connection pool configuration
├── drizzle.js                # Drizzle ORM instance wrapping db.js
├── drizzle.config.js         # Drizzle Kit configuration for migrations
├── schema.js                 # Database table schemas defined with Drizzle ORM
├── routes/                   # Route handlers & endpoint definitions
│   ├── auth.route.js
│   ├── order.route.js
│   └── student.route.js
├── controllers/              # HTTP request & response handlers
│   ├── auth.controller.js
│   ├── order.controller.js
│   └── student.controller.js
├── services/                 # Business logic & database operations
│   ├── auth.service.js
│   ├── order.service.js
│   └── student.service.js
└── middleware/               # Express middlewares (JWT auth, validation, errors)
    └── auth.middleware.js
```

### Layer Responsibilities

1. **Routes (`routes/*.route.js`):**
   - Define URL endpoints, HTTP methods, and chain middlewares.
   - Dispatch requests to the corresponding controller functions.
   - Do not contain business logic or response formatting.

2. **Controllers (`controllers/*.controller.js`):**
   - Handle the HTTP boundary (`req` and `res`).
   - Extract and validate request parameters, query strings, and body data.
   - Call appropriate service functions to perform business logic.
   - Return structured JSON responses with appropriate HTTP status codes.
   - Catch errors and delegate to error handling or return standard error responses.
   - **Never run SQL queries or call Drizzle models directly in controllers.**

3. **Services (`services/*.service.js`):**
   - Contain core business logic and database interactions.
   - Execute Drizzle ORM queries or parameterized PostgreSQL pool queries.
   - Return raw domain data, objects, or arrays. Throw descriptive errors when operations fail.
   - **Never access `req`, `res`, or HTTP status codes inside services.**

4. **Schema & Database (`schema.js`, `db.js`, `drizzle.js`):**
   - Define tables declaratively using Drizzle ORM (`pgTable`, `bigserial`, `varchar`, `integer`, etc.).
   - Explicitly define foreign key relations and defaults.

---

## 3. Referenced Agent Skills & Operating Rules

The following skills from `.agents/skills/` govern backend development. Always consult and follow their guidelines:

### A. API & Endpoint Design
> **Skill Reference:** [api-and-interface-design](../.agents/skills/api-and-interface-design/SKILL.md)

- **RESTful Naming:** Use plural nouns for resource collections (e.g., `/api/students`, `/api/orders`, `/api/auth`).
- **HTTP Methods:**
  - `GET`: Retrieve resources (idempotent, safe, no side effects).
  - `POST`: Create new resources (non-idempotent, returns `201 Created`).
  - `PUT`: Full replacement of a resource.
  - `PATCH`: Partial update of specific fields.
  - `DELETE`: Remove a resource (idempotent, returns `200` or `204`).
- **Consistent Response Shapes:**
  - Success responses: `{ "success": true, "data": ... }` or `{ "success": true, "message": "..." }`
  - Error responses: `{ "success": false, "message": "Human-readable explanation" }`
- **Standard HTTP Status Codes:**
  - `200 OK`: Successful retrieval or update.
  - `201 Created`: Successful resource creation.
  - `400 Bad Request`: Malformed payload or invalid input syntax.
  - `401 Unauthorized`: Missing, invalid, or expired authentication token.
  - `403 Forbidden`: Authenticated user lacks permission for the resource.
  - `404 Not Found`: Requested resource does not exist.
  - `409 Conflict`: Duplicate key or conflicting state (e.g., email already registered).
  - `422 Unprocessable Entity`: Input validation failure (e.g., password too short).
  - `500 Internal Server Error`: Unexpected server-side failure.

### B. Security & Hardening
> **Skill Reference:** [security-and-hardening](../.agents/skills/security-and-hardening/SKILL.md)  
> **Patterns Reference:** [hardening-patterns](../.agents/skills/security-and-hardening/references/hardening-patterns.md)

- **Input Validation at Boundaries:** Validate all inputs (`req.body`, `req.params`, `req.query`) in controllers or validation middlewares before reaching services.
- **SQL Injection Prevention:** Never construct SQL queries via string concatenation or template literals. Always use Drizzle ORM query builders (`db.select().from(...)`) or parameterized queries with `$1, $2` via `pg.Pool`.
- **Password Hashing:** Always hash passwords before storage using `bcrypt.hash(password, 10)` (or salt rounds 10–12). Never store or log plain-text passwords. Compare using `bcrypt.compare()`.
- **JWT Authentication:**
  - Sign tokens with `jwt.sign(payload, secret, { expiresIn: '1d' })`.
  - Validate in `verifyToken` middleware (`auth.middleware.js`) using the `Authorization: Bearer <token>` header.
  - Attach decoded claims (`req.user = decoded`) to the request object.
  - Read secrets from `process.env.JWT_SECRET`. Never hardcode secrets in source code.
- **Credential Hygiene:** Never commit `.env` or sensitive API keys. Use `.env.example` to document required variables.

### C. Database Operations & Migrations
> **Skill Reference:** [deprecation-and-migration](../.agents/skills/deprecation-and-migration/SKILL.md)

- **Declarative Schema:** Define all tables, column constraints, relations, and defaults in `schema.js`.
- **Migrations via Drizzle Kit:**
  - Run `npm run db:generate` to generate migration files.
  - Run `npm run db:migrate` to apply migrations safely.
- **Zero-Downtime Schema Migrations (Expand/Contract):**
  - **Expand:** Add new columns as nullable or with defaults. Never rename or drop existing active columns in-place.
  - **Migrate / Backfill:** Backfill existing rows in manageable batches without locking the table.
  - **Contract:** Drop or clean up deprecated columns only in a subsequent deploy after all code ceases referencing them.

### D. Performance & Query Optimization
> **Skill Reference:** [performance-optimization](../.agents/skills/performance-optimization/SKILL.md)  
> **Patterns Reference:** [optimization-patterns](../.agents/skills/performance-optimization/references/optimization-patterns.md)

- **Avoid N+1 Queries:** Never query related records in a loop. Use SQL `JOIN`s, aggregates (`COUNT`, `SUM`, `AVG`), or Drizzle relational queries.
- **Pagination:** Always paginate unbounded endpoints using `limit` and `offset` (e.g., `req.query.limit`, `req.query.page`).
- **Indexing:** Ensure foreign keys (e.g., `user_id`, `order_id`) and frequently filtered columns are indexed in the database schema.
- **Connection Management:** Use the centralized `pg.Pool` from `db.js`. Release clients properly if checking out connections directly.

### E. Error Handling & Observability
> **Skill Reference:** [observability-and-instrumentation](../.agents/skills/observability-and-instrumentation/SKILL.md)  
> **Debugging Reference:** [debugging-and-error-recovery](../.agents/skills/debugging-and-error-recovery/SKILL.md)

- **Structured Error Handling:** Wrap async operations in `try/catch` within controllers.
- **No Leaked Internals:** Do not send internal database errors, stack traces, or connection strings to clients. Return a generic message (`"Internal server error"`) while logging the actual error server-side.
- **Structured Logging:** Log operations with descriptive event messages and relevant metadata (endpoint, user ID, status code).
- **The Stop-the-Line Rule:** If a backend error occurs, stop adding features. Follow the 4-step triage process:
  1. *Reproduce* the issue with minimal input.
  2. *Diagnose* root cause from logs and query plans.
  3. *Fix* the underlying cause.
  4. *Guard* against recurrence with automated tests.

### F. Testing & Quality Assurance
> **Skill Reference:** [test-driven-development](../.agents/skills/test-driven-development/SKILL.md)

- **Red-Green-Refactor Loop:** Write a failing test first, write minimal code to pass, then refactor.
- **Service Isolation:** Test service functions independently by mocking database calls or using an isolated test database.
- **Integration Tests:** Test HTTP endpoints (status codes, headers, response format) with Supertest or similar test runners.
- **The Prove-It Pattern:** When a bug is reported, write a test that reproduces the bug before writing the fix.

### G. Code Review & Simplification
> **Skill Reference:** [code-review-and-quality](../.agents/skills/code-review-and-quality/SKILL.md)  
> **Simplification Reference:** [code-simplification](../.agents/skills/code-simplification/SKILL.md)

- **Five-Axis Review:** Check every change against *Correctness*, *Readability*, *Architecture*, *Security*, and *Performance*.
- **Early Returns:** Guard clauses should handle error conditions early to avoid deeply nested `if/else` statements.
- **Dead Code:** Remove unused imports, variables, and abandoned functions immediately.

### H. Source-Driven Grounding
> **Skill Reference:** [source-driven-development](../.agents/skills/source-driven-development/SKILL.md)

- Do not implement framework patterns from outdated memory. Verify patterns against official Express 5.x, Drizzle ORM, and PostgreSQL documentation before introducing new patterns.

---

## 4. Pre-Commit / Verification Checklist

Before finishing any task in the backend:
- [ ] Are routes, controllers, and services properly separated?
- [ ] Are all database operations encapsulated inside `services/`?
- [ ] Are inputs validated before being processed?
- [ ] Are queries protected against SQL injection (using Drizzle/parameterized queries)?
- [ ] Are passwords hashed with `bcrypt` and tokens verified with `verifyToken`?
- [ ] Are HTTP status codes semantically accurate (200, 201, 400, 401, 404, 500)?
- [ ] Are response envelopes consistent (`{ success, data/message }`)?
- [ ] Are secrets read from `process.env` without hardcoded fallbacks in production paths?
- [ ] Do all tests pass without regressions?
