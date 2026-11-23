# 📚 SE-SD2 / SD1 Lab — Full-Stack Course Syllabus & Topic Directory

[![Node.js](https://img.shields.io/badge/Node.js-v18+-68a063?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-v5.x-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-4169e1?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-v0.45+-C5F74F?style=flat&logo=drizzle&logoColor=black)](https://orm.drizzle.team/)
[![React](https://img.shields.io/badge/React-v19-61dafb?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v8-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=flat&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Postman](https://img.shields.io/badge/Postman-Tested-FF6C37?style=flat&logo=postman&logoColor=white)](https://www.postman.com/)

This repository is a structured, hands-on learning workspace for **Full-Stack Web Development**. It is designed to be used as a **step-by-step syllabus** where each module builds upon the previous one.

Use the tables below to quickly locate **which file covers which topic**.

---

## 🧭 Syllabus At-a-Glance

### 🖥️ Backend Track (Node.js, Express, PostgreSQL, Drizzle ORM, JWT)

| Module | Title | Primary Focus | Key Files |
|:---|:---|:---|:---|
| **1.1** | [Setup Express](#module-11-setup-express) | Basic HTTP server setup & port listening | `index.js`, `package.json` |
| **1.2** | [ES Modules & Run Scripts](#module-12-es-modules--run-scripts) | `"type": "module"`, ES6 `import/export`, npm scripts | `package.json`, `index.js` |
| **2** | [Routes & Controllers](#module-2-routes--controllers) | Separation of routes and controller handlers | `routes/student.route.js`, `controllers/student.controller.js` |
| **3** | [Connect Database](#module-3-connect-database) | PostgreSQL connection pool via `pg` | `db.js`, `controllers/student.controller.js` |
| **4** | [Services Layer](#module-4-services-layer) | 3-Tier architecture: Routes $\rightarrow$ Controllers $\rightarrow$ Services | `services/student.service.js`, `controllers/student.controller.js` |
| **5** | [Drizzle ORM](#module-5-drizzle-orm) | ORM table schema definition & query builder | `schema.js`, `drizzle.js`, `services/student.service.js` |
| **6** | [Migrations with Drizzle Kit](#module-6-create-and-migrate-tables-with-drizzle) | `drizzle.config.js`, `.env`, SQL migration files | `drizzle.config.js`, `schema.js`, `drizzle/*.sql` |
| **7** | [HTTP Request Methods (CRUD)](#module-7-http-request-methods-crud-api) | RESTful API: GET, POST, PUT, PATCH, DELETE | `routes/student.route.js`, `controllers/student.controller.js`, `services/student.service.js` |
| **8** | [API Testing with Postman](#module-8-setup--test-api-with-postman) | Testing CRUD endpoints, status codes & JSON bodies | `8 setup and test api with postman.md` |
| **9** | [Joins, Group By & Aggregates](#module-9-sql-joins-group-by--aggregates) | Relational tables, Foreign Keys, SQL JOINs, aggregations | `schema.js`, `routes/order.route.js`, `services/order.service.js` |
| **10** | [JWT & Password Hashing](#module-10-jwt-authentication--password-hashing) | `bcrypt` hashing, JWT token generation & auth middleware | `services/auth.service.js`, `middleware/auth.middleware.js`, `routes/auth.route.js` |

---

### 🎨 Frontend Track (React 19, Vite, Tailwind CSS v4, Router, Axios)

| Module | Title | Primary Focus | Key Files |
|:---|:---|:---|:---|
| **2** | [Tailwind CSS Initialized](#module-2-tailwind-css-setup) | Tailwind CSS v4 utility classes & Vite setup | `src/App.jsx`, `src/index.css` |
| **3** | [Client-Side Routing](#module-3-react-router-spa-navigation) | SPA navigation with `react-router-dom` | `src/App.jsx`, `src/components/Nav.jsx`, `src/pages/*` |
| **4** | [Reusable Components](#module-4-reusable-components) | UI decomposition into modular pieces | `src/components/Navbar.jsx`, `src/components/Footer.jsx` |
| **5** | [Props & Data Flow](#module-5-props--unidirectional-data-flow) | Passing read-only data from parent to child | `src/components/UserProfile.jsx`, `src/pages/Home.jsx` |
| **6** | [Hooks (useState)](#module-6-react-hooks-usestate) | Preserving state & triggering re-renders | `src/components/UseStateExample.jsx` |
| **7** | [Event Handling & Forms](#module-7-event-handling--user-interactions) | Forms, controlled inputs, `onClick`, `onChange`, `onSubmit` | `src/components/EventHandlingExample.jsx` |
| **8** | [Conditional & List Rendering](#module-8-conditional--list-rendering) | Ternary operators, `&&`, `.map()`, unique `key` props | `src/components/ConditionalAndListExample.jsx` |
| **9.1** | [API Fetching (Single useEffect)](#module-91-api-fetching-single-useeffect) | Asynchronous `fetch()` on component mount | `src/components/realLifeApi.jsx` |
| **9.2** | [API Fetching (Multiple useEffect)](#module-92-api-fetching-multiple-useeffect) | Decoupled loading states for multiple data sources | `src/components/realLifeApi.jsx` |
| **9.3** | [Axios Implementation](#module-93-axios-implementation) | Modern HTTP client, automatic JSON parsing, error handling | `src/components/axiosRealLifeApi.jsx` |

---

## 🖥️ Backend Syllabus: File-to-Topic Mapping

### Module 1.1: Setup Express
📁 **Folder:** [Backend/1.1 Setup Express](./Backend/1.1%20Setup%20Express)  
📖 **Lecture Guide:** [1.1 Setup.express.md](./Backend/1.1%20Setup%20Express/1.1%20Setup.express.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `index.js` | Initializes Express app, creates test route `GET /`, starts HTTP server on `PORT 3000`. |
| `package.json` | Project manifest declaring the `express` dependency. |

---

### Module 1.2: ES Modules & Run Scripts
📁 **Folder:** [Backend/1.2 ESmodule and run script](./Backend/1.2%20ESmodule%20and%20run%20script)  
📖 **Lecture Guide:** [1.2 ESmodule and run script.md](./Backend/1.2%20ESmodule%20and%20run%20script/1.2%20ESmodule%20and%20run%20script.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `package.json` | Configures `"type": "module"` for native ES6 syntax; defines `"start"` and `"dev"` scripts. |
| `index.js` | Modernizes server code using `import express from "express"` instead of `require()`. |

---

### Module 2: Routes & Controllers
📁 **Folder:** [Backend/2 routes and controllers](./Backend/2%20routes%20and%20controllers)  
📖 **Lecture Guide:** [2 routes and controllers.md](./Backend/2%20routes%20and%20controllers/2%20routes%20and%20controllers.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `routes/student.route.js` | Uses `express.Router()` to isolate URL routing definitions (`/profile`, `/details`). |
| `controllers/student.controller.js` | Contains request handler functions (`profileFunction`, `detailsFunction`) sending HTTP responses. |
| `index.js` | Mounts the router module via `app.use("/api/students", studentRouter)`. |

---

### Module 3: Connect Database
📁 **Folder:** [Backend/3 connect DB](./Backend/3%20connect%20DB)  
📖 **Lecture Guide:** [3 connect DB.md](./Backend/3%20connect%20DB/3%20connect%20DB.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `db.js` | Sets up PostgreSQL connection pooling using the `pg` library (`new Pool(...)`). |
| `controllers/student.controller.js` | Executes raw SQL queries (`client.query(...)`) inside controller functions. |
| `index.js` | Verifies live database connectivity on server launch. |

---

### Module 4: Services Layer
📁 **Folder:** [Backend/4 services layer](./Backend/4%20services%20layer)  
📖 **Lecture Guide:** [4 services layer.md](./Backend/4%20services%20layer/4%20services%20layer.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `services/student.service.js` | Encapsulates database queries and business logic away from the controller. |
| `controllers/student.controller.js` | Strictly handles incoming requests, calls service functions, and formats HTTP responses. |
| `routes/student.route.js` | Directs incoming endpoints to their designated controller functions. |

---

### Module 5: Drizzle ORM
📁 **Folder:** [Backend/5 drizzle orm](./Backend/5%20drizzle%20orm)  
📖 **Lecture Guide:** [5 drizzle orm.md](./Backend/5%20drizzle%20orm/5%20drizzle%20orm.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `schema.js` | Defines PostgreSQL table blueprint (`testTable`) in JavaScript using `pgTable`, `bigserial`, and `varchar`. |
| `drizzle.js` | Initializes Drizzle ORM client instance with `drizzle(client)`. |
| `services/student.service.js` | Replaces raw SQL strings with Drizzle query builder: `db.select().from(testTable)`. |

---

### Module 6: Create and Migrate Tables with Drizzle
📁 **Folder:** [Backend/6 Create and migrate table with drizzle.md](./Backend/6%20Create%20and%20migrate%20table%20with%20drizzle.md)  
📖 **Lecture Guide:** [6.create and migrate table.md](./Backend/6%20Create%20and%20migrate%20table%20with%20drizzle.md/6.create%20and%20migrate%20table.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `drizzle.config.js` | Drizzle Kit configuration: defines PostgreSQL dialect, schema path (`./schema.js`), output folder (`./drizzle`), and DB URL. |
| `.env` | Stores sensitive `DATABASE_URL` credentials safely outside of version control. |
| `schema.js` | Defines new database tables (e.g. `courses`) using Drizzle table definitions. |
| `drizzle/*.sql` | Generated migration SQL scripts tracking schema version history. |
| `package.json` | Adds migration CLI scripts: `"db:generate": "drizzle-kit generate"` and `"db:migrate": "drizzle-kit migrate"`. |

---

### Module 7: HTTP Request Methods (CRUD API)
📁 **Folder:** [Backend/7 HTTP Request methods](./Backend/7%20HTTP%20Request%20methods)  
📖 **Lecture Guide:** [7 HTTP Request methods.md](./Backend/7%20HTTP%20Request%20methods/7%20HTTP%20Request%20methods.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `index.js` | Enables JSON body parsing middleware using `app.use(express.json())`. |
| `routes/student.route.js` | Defines RESTful routes for 5 HTTP verbs: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `PATCH /:id`, `DELETE /:id`. |
| `controllers/student.controller.js` | Parses route params (`req.params.id`) & JSON bodies (`req.body`); returns appropriate status codes (`200`, `201`, `400`, `404`, `500`). |
| `services/student.service.js` | Implements complete Drizzle CRUD queries: `db.select()`, `db.insert()`, `db.update()`, and `db.delete()`. |

---

### Module 8: Setup & Test API with Postman
📁 **Folder:** [Backend/8 setup and test api with postman](./Backend/8%20setup%20and%20test%20api%20with%20postman)  
📖 **Lecture Guide:** [8 setup and test api with postman.md](./Backend/8%20setup%20and%20test%20api%20with%20postman/8%20setup%20and%20test%20api%20with%20postman.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `8 setup and test api with postman.md` | Complete tutorial: installing Postman on Windows (`.exe` and `winget`), creating collections, setting `Content-Type: application/json`, sending JSON payloads, and validating HTTP responses. |

---

### Module 9: SQL JOINs, GROUP BY & Aggregates
📁 **Folder:** [Backend/9 Joins, Group By and Aggregate Functions](./Backend/9%20Joins,%20Group%20By%20and%20Aggregate%20Functions)  
📖 **Lecture Guide:** [9 Joins, Group By and Aggregate Functions.md](./Backend/9%20Joins,%20Group%20By%20and%20Aggregate%20Functions/9%20Joins,%20Group%20By%20and%20Aggregate%20Functions.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `schema.js` | Models 3 relational tables with Foreign Keys: `userTable`, `orderTable` (`user_id` $\rightarrow$ `users.id`), and `paymentTable`. |
| `routes/order.route.js` | Declares routes for order creation, payments, and analytical endpoints (`/inner-join`, `/left-join`, `/aggregates`, `/group-by-user`, `/having-filter`, `/full-details`). |
| `controllers/order.controller.js` | Handles analytical requests and returns structured query results. |
| `services/order.service.js` | Implements advanced queries using Drizzle: `.innerJoin()`, `.leftJoin()`, `count()`, `sum()`, `avg()`, `min()`, `max()`, `.groupBy()`, and `.having()`. |
| `package.json` | Adds `"db:push": "drizzle-kit push"` for rapid schema prototyping. |

---

### Module 10: JWT Authentication & Password Hashing
📁 **Folder:** [Backend/10 jwt and hash](./Backend/10%20jwt%20and%20hash)  
📖 **Lecture Guide:** [10 jwt and hash.md](./Backend/10%20jwt%20and%20hash/10%20jwt%20and%20hash.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `services/auth.service.js` | Hashes passwords with `bcrypt.hash(password, 10)`, verifies passwords with `bcrypt.compare()`, and generates signed tokens with `jwt.sign()`. |
| `middleware/auth.middleware.js` | `verifyToken` middleware: extracts `Bearer <token>` from the `Authorization` header, validates with `jwt.verify()`, and attaches user info to `req.user`. |
| `routes/auth.route.js` | Defines public endpoints (`/register`, `/login`, `/users`) and protected endpoints (`GET /profile` guarded by `verifyToken`). |
| `controllers/auth.controller.js` | Handles user registration, issues JWT tokens on login, and returns authenticated profile data. |
| `.env` | Stores `JWT_SECRET` and `DATABASE_URL`. |

---

## 🎨 Frontend Syllabus: File-to-Topic Mapping

### Module 2: Tailwind CSS Setup
📁 **Folder:** [FrontEnd/2.Tailwind initilaized](./FrontEnd/2.Tailwind%20initilaized)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/index.css` | Initializes Tailwind CSS v4 using `@import "tailwindcss";`. |
| `vite-project/src/App.jsx` | Demonstrates responsive UI styling using Tailwind utility classes (`flex`, `grid`, `p-4`, `text-center`). |
| `vite-project/vite.config.js` | Integrates `@tailwindcss/vite` plugin into the Vite build configuration. |

---

### Module 3: React Router (SPA Navigation)
📁 **Folder:** [FrontEnd/3.Routes](./FrontEnd/3.Routes)  
📖 **Lecture Guide:** [routing.md](./FrontEnd/3.Routes/vite-project/routing.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/main.jsx` | Wraps the application inside `<BrowserRouter>` from `react-router-dom`. |
| `vite-project/src/App.jsx` | Sets up `<Routes>` container and defines route paths (`<Route path="..." element={<Page />} />`). |
| `vite-project/src/components/Nav.jsx` | Navigation bar using `<Link to="...">` for instant client-side page switching without reload. |
| `vite-project/src/pages/*` | Routed page views: `Home.jsx`, `About.jsx`, and `Dashboard.jsx`. |

---

### Module 4: Reusable Components
📁 **Folder:** [FrontEnd/4.Reusable Components](./FrontEnd/4.Reusable%20Components)  
📖 **Lecture Guide:** [reusable_components.md](./FrontEnd/4.Reusable%20Components/vite-project/reusable_components.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/components/Navbar.jsx` | Reusable header and navigation bar component. |
| `vite-project/src/components/Footer.jsx` | Reusable footer component shared across views. |
| `vite-project/src/pages/Home.jsx` | Demonstrates composing multiple reusable components into a complete page layout. |

---

### Module 5: Props & Unidirectional Data Flow
📁 **Folder:** [FrontEnd/5.PROPS](./FrontEnd/5.PROPS)  
📖 **Lecture Guide:** [Props.md](./FrontEnd/5.PROPS/Props.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `src/components/UserProfile.jsx` | Child component accepting and rendering props (`name`, `email`, `role`). |
| `src/pages/Home.jsx` | Parent component passing data down to child components via JSX attributes. |
| `Props.md` | Explains prop immutability, parent-to-child data flow, and component reusability. |

---

### Module 6: React Hooks (useState)
📁 **Folder:** [FrontEnd/6.Hooks](./FrontEnd/6.Hooks)  
📖 **Lecture Guide:** [useState.md](./FrontEnd/6.Hooks/useState.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `src/components/UseStateExample.jsx` | Implements state management using `useState()`: counters, toggle switches, and reactive re-renders. |
| `useState.md` | Deep dive into how React preserves state across renders and how updater functions work. |

---

### Module 7: Event Handling & User Interactions
📁 **Folder:** [FrontEnd/7.EventHandling-UserInteraction](./FrontEnd/7.EventHandling-UserInteraction)  
📖 **Lecture Guide:** [EventHandling&UserInteraction.md](./FrontEnd/7.EventHandling-UserInteraction/vite-project/EventHandling&UserInteraction.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/components/EventHandlingExample.jsx` | Handles events (`onClick`, `onChange`, `onSubmit`), implements controlled inputs with two-way binding, and calls `e.preventDefault()`. |
| `vite-project/EventHandling&UserInteraction.md` | Guide to React synthetic events, input change tracking, and form submission handling. |

---

### Module 8: Conditional & List Rendering
📁 **Folder:** [FrontEnd/8.ConditionalAndList](./FrontEnd/8.ConditionalAndList)  
📖 **Lecture Guide:** [ConditionalRendering&Lists.md](./FrontEnd/8.ConditionalAndList/vite-project/ConditionalRendering&Lists.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/components/ConditionalAndListExample.jsx` | Demonstrates conditional display (`&&` and `? :`), array mapping (`.map()`), and assigning unique `key` props. |
| `vite-project/ConditionalRendering&Lists.md` | Detailed explanation of dynamic rendering and why Virtual DOM needs keys. |

---

### Module 9.1: API Fetching (Single useEffect)
📁 **Folder:** [FrontEnd/9.1.RealAPICallwithSingleuseEffect](./FrontEnd/9.1.RealAPICallwithSingleuseEffect)  
📖 **Lecture Guide:** [realLifeApi.md](./FrontEnd/9.1.RealAPICallwithSingleuseEffect/vite-project/realLifeApi.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/components/realLifeApi.jsx` | Triggers API request on component mount with `useEffect`, fetches data using native `fetch()` + `async/await`, stores data in `useState`, and renders loading states. |

---

### Module 9.2: API Fetching (Multiple useEffect)
📁 **Folder:** [FrontEnd/9.2.RealAPICallwithSeparateuseEffect](./FrontEnd/9.2.RealAPICallwithSeparateuseEffect)  
📖 **Lecture Guide:** [realLifeApi.md](./FrontEnd/9.2.RealAPICallwithSeparateuseEffect/vite-project/realLifeApi.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/components/realLifeApi.jsx` | Manages multiple asynchronous endpoints in parallel by separating side-effects into isolated `useEffect` hooks with independent loading/error states. |

---

### Module 9.3: Axios Implementation
📁 **Folder:** [FrontEnd/9.3.AxiosImplementation9.2](./FrontEnd/9.3.AxiosImplementation9.2)  
📖 **Lecture Guide:** [axiosRealLifeApi.md](./FrontEnd/9.3.AxiosImplementation9.2/vite-project/axiosRealLifeApi.md)

| File | Topic / Responsibility Covered |
|:---|:---|
| `vite-project/src/components/axiosRealLifeApi.jsx` | Refactors `fetch()` to `axios.get()`, leveraging automatic JSON transformation and cleaner error catching. |
| `vite-project/axiosRealLifeApi.md` | Compares Fetch vs. Axios in syntax, configuration, error catching, and production use cases. |

---

## ⚡ Complete API Reference (Backend Modules 7, 9, 10)

| Method | Endpoint | Auth | Layer / File | Purpose |
|:---:|:---|:---:|:---|:---|
| `GET` | `/api/students` | None | `student.route.js` $\rightarrow$ `student.service.js` | Fetch all student records |
| `GET` | `/api/students/:id` | None | `student.route.js` $\rightarrow$ `student.service.js` | Fetch student by ID |
| `POST` | `/api/students` | None | `student.route.js` $\rightarrow$ `student.service.js` | Create a new student |
| `PUT` | `/api/students/:id` | None | `student.route.js` $\rightarrow$ `student.service.js` | Replace student record |
| `PATCH` | `/api/students/:id` | None | `student.route.js` $\rightarrow$ `student.service.js` | Update specific student fields |
| `DELETE` | `/api/students/:id` | None | `student.route.js` $\rightarrow$ `student.service.js` | Delete a student record |
| `POST` | `/api/auth/register` | None | `auth.route.js` $\rightarrow$ `auth.service.js` | Register user with bcrypt hashing |
| `POST` | `/api/auth/login` | None | `auth.route.js` $\rightarrow$ `auth.service.js` | Validate password & return JWT token |
| `GET` | `/api/auth/profile` | **Bearer JWT** | `auth.middleware.js` $\rightarrow$ `auth.route.js` | Protected route returning logged-in user |
| `GET` | `/api/auth/users` | None | `auth.route.js` $\rightarrow$ `auth.service.js` | List registered users (passwords hidden) |
| `POST` | `/api/orders` | None | `order.route.js` $\rightarrow$ `order.service.js` | Place order with Foreign Key (`user_id`) |
| `POST` | `/api/orders/payment` | None | `order.route.js` $\rightarrow$ `order.service.js` | Record order payment with Foreign Keys |
| `GET` | `/api/orders/inner-join` | None | `order.route.js` $\rightarrow$ `order.service.js` | SQL `INNER JOIN` (Orders + Users) |
| `GET` | `/api/orders/left-join` | None | `order.route.js` $\rightarrow$ `order.service.js` | SQL `LEFT JOIN` (All Users + Orders) |
| `GET` | `/api/orders/aggregates` | None | `order.route.js` $\rightarrow$ `order.service.js` | `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` queries |
| `GET` | `/api/orders/group-by-user` | None | `order.route.js` $\rightarrow$ `order.service.js` | Analytical `GROUP BY users.id` summary |
| `GET` | `/api/orders/having-filter` | None | `order.route.js` $\rightarrow$ `order.service.js` | `GROUP BY` filtered with `HAVING` condition |
| `GET` | `/api/orders/full-details` | None | `order.route.js` $\rightarrow$ `order.service.js` | 3-table join (`orders` + `users` + `payments`) |

---

## 🚀 How to Run the Projects

### Running Any Backend Module
```bash
# 1. Navigate to the module folder (e.g. Module 10)
cd "Backend/10 jwt and hash"

# 2. Install dependencies
npm install

# 3. Create .env with your PostgreSQL database URL and JWT secret:
# DATABASE_URL=postgresql://user:pass@host:port/db
# JWT_SECRET=your_secret_key

# 4. (For modules 6, 9, 10) Sync database schema
npm run db:push

# 5. Start the server
npm run dev
```

### Running Any Frontend Module
```bash
# For modules containing a vite-project subfolder (e.g. Module 9.3):
cd "FrontEnd/9.3.AxiosImplementation9.2/vite-project"
npm install
npm run dev

# For root-level modules (e.g. Module 5 or 6):
cd "FrontEnd/5.PROPS"
npm install
npm run dev
```

---

## 📌 Summary of Architecture Patterns

```
Frontend (React 19 / Axios / React Router)
   │
   ▼ HTTP Request (JSON body, Bearer JWT)
Middleware (express.json, verifyToken)
   │
   ▼
Routes (student.route.js, auth.route.js, order.route.js)
   │
   ▼
Controllers (student.controller.js, auth.controller.js, order.controller.js)
   │
   ▼
Services (student.service.js, auth.service.js, order.service.js)
   │
   ▼
Drizzle ORM (schema.js, drizzle.js)
   │
   ▼
PostgreSQL Database (Supabase / Local)
```
