# Final Combined Work

A brief roadmap and guide to the combined full-stack projects integrating the React frontend, Express backend, PostgreSQL database, and AI agent skill setup.

---

### 1. Project Purpose & Workspaces
- Combines the standalone `Backend` and `Frontend` projects into working full-stack workspaces inside `Final Combined Work/`
- `Backend-Frontend Interaction/` -- Full-stack React + Express + PostgreSQL integration where the frontend fetches live data from the local backend API
- `Agent Skill Setup/` -- Full-stack workspace demonstrating `.agents/skills/`, `skills-lock.json`, and hierarchical `AGENTS.md` instructions (`AGENTS.md`, `Backend/AGENTS.md`, `Frontend/AGENTS.md`)

### 2. Technologies Used
- Backend: Node.js (ES Modules, `"type": "module"`), Express (`^5.2.1`), PostgreSQL (`pg` `^8.23.1`), Drizzle ORM (`drizzle-orm` `^0.45.4`, `drizzle-kit` `^0.31.11`), `dotenv` (`^18.0.8`), `bcrypt` (`^6.0.0`), `jsonwebtoken` (`^9.0.3`)
- Frontend: React (`^19.2.8`), React DOM (`^19.2.8`), Vite (`^8.3.0`), Tailwind CSS v4 (`tailwindcss` `^4.3.3`, `@tailwindcss/vite` `^4.3.3`), React Router (`react-router-dom` `^7.18.4`), Axios (`^1.20.0`), ESLint (`^10.10.0`)

### 3. Overall Project Structure
```text
Final Combined Work/
├── Agent Skill Setup/
│   ├── .agents/skills/       # Installed engineering skills
│   ├── AGENTS.md             # Root agent instructions
│   ├── Backend/              # Express + Drizzle ORM + PostgreSQL API
│   ├── Frontend/             # React + Vite + Tailwind CSS app
│   └── skills-lock.json      # Pinned skill versions and hashes
└── Backend-Frontend Interaction/
    ├── .agents/skills/       # Installed engineering skills
    ├── AGENTS.md             # Root agent instructions
    ├── Backend/
    │   ├── index.js          # Express server, CORS middleware, route mounting (port 3000)
    │   ├── db.js             # PostgreSQL pg.Pool & checkDBConnection()
    │   ├── drizzle.js        # Drizzle ORM instance
    │   ├── drizzle.config.js # Drizzle Kit migration config
    │   ├── schema.js         # Tables: test_table, courses, users, orders, payments
    │   ├── routes/           # student.route.js, auth.route.js, order.route.js
    │   ├── controllers/      # student.controller.js, auth.controller.js, order.controller.js
    │   ├── services/         # student.service.js, auth.service.js, order.service.js
    │   └── middleware/       # auth.middleware.js (verifyToken)
    └── Frontend/
        ├── vite.config.js    # Vite plugins & /api proxy to http://localhost:3000
        └── src/
            ├── main.jsx      # BrowserRouter entry point
            ├── App.jsx       # Route definitions (including /backend-interaction)
            ├── BackendInteraction.jsx # Axios integration page calling /api/students
            └── components/
                └── Navbar.jsx # Navigation links including "Backend API"
```

### 4. How Frontend & Backend Communicate
- In `Backend-Frontend Interaction/Frontend/src/BackendInteraction.jsx`, the React component calls `axios.get("http://localhost:3000/api/students")` inside `useEffect` on mount (and when clicking **Re-fetch API**)
- In `Backend/index.js`, custom CORS middleware sets `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Headers`, and `Access-Control-Allow-Methods` (`GET, POST, PUT, PATCH, DELETE, OPTIONS`) so the browser permits cross-origin requests from `http://localhost:5173` to `http://localhost:3000`
- In `Frontend/vite.config.js`, `server.proxy` forwards `/api` requests to `http://localhost:3000` (`changeOrigin: true`)
- Request flow: `BackendInteraction.jsx` -> `GET /api/students` -> `routes/student.route.js` -> `getAllStudentsController` (`controllers/student.controller.js`) -> `getAllStudentsService` (`services/student.service.js`) -> Drizzle ORM query on `test_table` in PostgreSQL
- Response format: HTTP `200 OK` with JSON `{ "success": true, "count": ..., "data": [...] }`
- Frontend state lifecycle: `BackendInteraction.jsx` tracks `loading`, `error`, `statusCode`, and `data` with `useState` to render a loading spinner, connection error tips, formatted student cards, and a raw JSON preview
- Additional backend API groups mounted in `Backend/index.js`: `/api/student`, `/api/students`, `/api/auth` (`/register`, `/login`, `/profile`, `/users`), and `/api/orders` (`/`, `/payment`, `/payments`, `/inner-join`, `/left-join`, `/with-where`, `/aggregates`, `/group-by-user`, `/having-filter`, `/full-details`)

### 5. Installation & Configuration
- Install dependencies for both `Backend` and `Frontend` (shown for `Backend-Frontend Interaction`; the same steps apply to `Agent Skill Setup`):
```bash
cd "Final Combined Work/Backend-Frontend Interaction/Backend"
npm install

cd "../Frontend"
npm install
```
- Create or update `Backend/.env` with your PostgreSQL connection string and JWT secret:
```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your_jwt_secret_key
```
- Push or migrate the database schema from the `Backend` directory:
```bash
cd "Final Combined Work/Backend-Frontend Interaction/Backend"
npm run db:push
# or generate and apply SQL migrations:
npm run db:generate
npm run db:migrate
```

### 6. Running Both Projects Together
- Because the backend and frontend are separate apps, run them simultaneously in two terminals.
- Terminal 1 -- Start the Express backend (`http://localhost:3000`):
```bash
cd "Final Combined Work/Backend-Frontend Interaction/Backend"
npm run dev
```
- Terminal 2 -- Start the React Vite frontend (`http://localhost:5173`):
```bash
cd "Final Combined Work/Backend-Frontend Interaction/Frontend"
npm run dev
```
- *(On Windows PowerShell, if script execution is disabled, run `npm.cmd run dev`.)*
- Open `http://localhost:5173/` in your browser and click **Backend API** in the navbar (or visit `http://localhost:5173/backend-interaction`) to view live student data from `http://localhost:3000/api/students`
- Other available frontend routes in `App.jsx`: `/`, `/group1/about`, `/group2/dashboard`, `/usestate`, `/event-handling`, `/conditional-list`, `/real-life-api`, `/axios-real-life-api`
