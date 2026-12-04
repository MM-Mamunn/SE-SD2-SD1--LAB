# Backend Learning

A brief roadmap and guide to all Node.js, Express, PostgreSQL, Drizzle ORM, and JWT authentication topics covered in this project.

---

### 1. Project Purpose & Tech Stack
- Progressive backend learning workspace organized into step-by-step modules from `1.1 Setup Express` to `10 jwt and hash`
- Runtime & modules: Node.js with ES Modules (`"type": "module"`)
- Web framework: Express (`express` `^5.2.1`) for routing, JSON parsing (`express.json()`), and HTTP responses
- Database & ORM: PostgreSQL (`pg` `^8.23.1`), Drizzle ORM (`drizzle-orm` `^0.45.4`), and Drizzle Kit (`drizzle-kit` `^0.31.11`)
- Authentication & config: `bcrypt` (`^6.0.0`), `jsonwebtoken` (`^9.0.3`), and `dotenv` (`^18.0.8`)

### 2. Project Structure
- `1.1 Setup Express` -- CommonJS Express server (`require('express')`) and `GET /` on port `3000`
- `1.2 ESmodule and run script` -- ES6 `import`/`export` syntax, `"type": "module"`, and `"start"` / `"dev"` scripts
- `2 routes and controllers` -- Separating URL routing (`routes/student.route.js`) from handlers (`controllers/student.controller.js`)
- `3 connect DB` -- PostgreSQL connection pool via `pg.Pool` in `db.js`
- `4 services layer` -- Moving database queries into `services/student.service.js`
- `5 drizzle orm` -- Table schema (`schema.js`), Drizzle client (`drizzle.js`), and Drizzle query builder
- `6 Create and migrate table with drizzle.md` -- `drizzle.config.js`, `.env`, and SQL migration generation
- `7 HTTP Request methods` -- Full REST CRUD (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with `express.json()`
- `8 setup and test api with postman` -- Testing endpoints, headers, and JSON payloads in Postman
- `9 Joins, Group By and Aggregate Functions` -- Relational tables (`users`, `orders`, `payments`), `INNER JOIN`, `LEFT JOIN`, `COUNT`/`SUM`/`AVG`/`MIN`/`MAX`, `GROUP BY`, `HAVING`
- `10 jwt and hash` -- Complete backend combining all modules with `bcrypt` password hashing and JWT protection

### 3. Key Components & Responsibilities (Module 10)
- `index.js` -- Calls `checkDBConnection()`, configures `express.json()`, mounts `/api/student`, `/api/students`, `/api/auth`, and `/api/orders`, and listens on port `3000`
- `db.js` -- Creates the `pg.Pool` using `process.env.DATABASE_URL` and exports `checkDBConnection()`
- `drizzle.js` -- Wraps the `pg` pool with `drizzle(pool)` to provide the ORM query instance
- `schema.js` -- Defines PostgreSQL tables: `testTable` (`test_table`), `courseTable` (`courses`), `userTable` (`users`), `orderTable` (`orders`), and `paymentTable` (`payments`)
- `drizzle.config.js` -- Configures `drizzle-kit` (`dialect: "postgresql"`, `schema: "./schema.js"`, `out: "./drizzle"`)
- `routes/` (`student.route.js`, `auth.route.js`, `order.route.js`) -- Defines endpoint paths, HTTP methods, and middleware chains
- `controllers/` (`student.controller.js`, `auth.controller.js`, `order.controller.js`) -- Reads `req.params`, `req.query`, and `req.body`, calls services, and returns JSON with HTTP status codes (`200`, `201`, `400`, `401`, `404`, `409`, `500`)
- `services/` (`student.service.js`, `auth.service.js`, `order.service.js`) -- Runs Drizzle ORM queries (`select`, `insert`, `update`, `delete`, joins, aggregates) without accessing `req` or `res`
- `middleware/auth.middleware.js` -- Exports `verifyToken` to read `Authorization: Bearer <token>`, verify it with `jwt.verify()`, and attach `req.user`
- `drizzle/` -- Stores generated SQL migration files (`0000_outstanding_hydra.sql`, `0001_common_bullseye.sql`) and snapshots

### 4. Setup & Installation
- Navigate into a module folder (for example, `Backend/10 jwt and hash`) and install dependencies:
```bash
cd "Backend/10 jwt and hash"
npm install
```
- Note: On Windows PowerShell, if script execution is restricted, use `npm.cmd install`.

### 5. Configuration
- Modules `6` through `10` read environment variables from a `.env` file via `dotenv.config()`
- Create a `.env` file inside the module folder you are running:
```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your_jwt_secret_key
```
- `DATABASE_URL` is used by `db.js` and `drizzle.config.js`
- `JWT_SECRET` is used by `controllers/auth.controller.js` (`jwt.sign`) and `middleware/auth.middleware.js` (`jwt.verify`)

### 6. Database Migrations & Running the Server
- Sync or migrate the Drizzle schema (available in modules `6`, `7`, `8`, `9`, and `10`):
```bash
npm run db:generate
npm run db:migrate
# or push schema directly during development:
npm run db:push
```
- Start the Express server (runs `node index.js` on `http://localhost:3000`):
```bash
npm run dev
# or
npm start
```
- Visit `http://localhost:3000/` to confirm the server responds with `Hello World!!`

### 7. API Endpoints Overview (Module 10)
- Root: `GET /`
- Students (`/api/students` and `/api/student`): `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `PATCH /:id`, `DELETE /:id` (plus `/profile`, `/details`, `/detailsbydrizzle`)
- Auth (`/api/auth`): `POST /register`, `POST /login`, `GET /profile` (protected by `verifyToken`), `GET /users`
- Orders & SQL Analytics (`/api/orders`): `POST /`, `POST /payment`, `GET /`, `GET /payments`, `GET /inner-join`, `GET /left-join`, `GET /with-where`, `GET /aggregates`, `GET /group-by-user`, `GET /having-filter`, `GET /full-details`
