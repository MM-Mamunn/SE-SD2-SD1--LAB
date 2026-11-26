# Backend–Frontend Interaction

A beginner-friendly guide to connecting a **React (Vite) frontend** to our local **Express.js backend** and displaying live API data.

In previous lectures, we fetched data from external third-party APIs (like the Vercel mock API in `axiosRealLifeApi.jsx`). In this lecture, we connect our own frontend to our own local backend server!

---

## 1. Introduction

### What is Backend–Frontend Interaction?
In modern full-stack web development, an application is split into two major parts:
- **Frontend (Client):** The user interface running in the user's browser (built with React, HTML, CSS, JavaScript). It handles what the user sees, clicks, and interacts with.
- **Backend (Server):** The server-side program running in Node.js/Express. It handles business logic, databases, security, and serves data through an **API (Application Programming Interface)**.

**Backend–Frontend interaction** is the process where the frontend sends a request over the network (HTTP) to the backend server, and the backend server returns data (usually as JSON) for the frontend to display.

```
┌────────────────────────┐                   ┌────────────────────────┐
│     React Frontend     │                   │     Express Backend    │
│  http://localhost:5173 │                   │  http://localhost:3000 │
└───────────┬────────────┘                   └───────────┬────────────┘
            │                                            │
            │  1. HTTP GET /api/students                 │
            ├───────────────────────────────────────────►│
            │                                            │
            │  2. JSON Response:                         │
            │     { "success": true, "data": [...] }     │
            │◄───────────────────────────────────────────┤
            │                                            │
   3. Update React State                                 │
   4. Render on Screen                                   │
```

---

## 2. Project Structure

Here are the key files involved in this interaction across both workspaces:

```
connected-agent/
├── Backend/
│   ├── index.js                     # Express app setup, CORS middleware, port 3000
│   ├── routes/
│   │   └── student.route.js         # Routes definition (e.g., /api/students)
│   └── controllers/
│       └── student.controller.js   # Controller containing getAllStudentsController() logic
│
└── Frontend/
    ├── vite.config.js               # Vite config (development proxy for /api)
    └── src/
        ├── App.jsx                  # Main application routes (<Route path="/backend-interaction" />)
        ├── BackendInteraction.jsx   # React component that calls the backend API
        └── components/
            └── Navbar.jsx           # Navigation bar with link to "Backend API"
```

### Purpose of Each File:
1. **`Backend/index.js`**: Starts the Express server on port `3000`, enables JSON parsing, configures CORS headers, and mounts the student routes under `/api/student` and `/api/students`.
2. **`Backend/routes/student.route.js`**: Maps the GET request at `/` (mounted at `/api/students`) to `getAllStudentsController`.
3. **`Backend/controllers/student.controller.js`**: Contains `getAllStudentsController`, which fetches all student records from the database and returns them in a JSON response.
4. **`Frontend/src/BackendInteraction.jsx`**: The React component that uses `axios` to make the HTTP request, manages `loading` and `error` states, and renders the result.
5. **`Frontend/src/App.jsx`**: Registers the route `/backend-interaction` in the React Router.
6. **`Frontend/src/components/Navbar.jsx`**: Adds a navigation link so users can easily click to view the demonstration.
7. **`Frontend/vite.config.js`**: Configures Vite's development proxy so requests to `/api` seamlessly forward to `http://localhost:3000`.

---

## 3. Understanding the Existing API

Instead of creating a new endpoint, we use the existing `/api/students` endpoint from our Express backend:

### Endpoint Details:
- **URL:** `http://localhost:3000/api/students`
- **HTTP Method:** `GET`
- **Controller Function:** `getAllStudentsController` in `Backend/controllers/student.controller.js`
- **Service Function:** `getAllStudentsService` in `Backend/services/student.service.js`
- **Request Headers:** Standard HTTP headers (no authentication token or request body required).
- **HTTP Status Code:** `200 OK`

### Existing Backend Implementation:
In `Backend/controllers/student.controller.js`:
```javascript
// 1. GET /api/students - Retrieve all students
const getAllStudentsController = async (req, res) => {
  try {
    const students = await getAllStudentsService();
    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (err) {
    console.error("GET all error:", err.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
```

### Expected Response:
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "Alice",
      "cgpa": 3.5,
      "created_at": "2026-10-15T04:04:14.530Z",
      "password": "123"
    },
    {
      "id": 2,
      "name": "Bob",
      "cgpa": 3.3,
      "created_at": "2026-10-15T04:04:28.142Z",
      "password": "1234"
    }
  ]
}
```

> **Why this endpoint is ideal:** It interacts with our database using Drizzle ORM and demonstrates a complete, production-style REST API read flow from database to controller to frontend.

---

## 4. Frontend Implementation

We created a dedicated component named `BackendInteraction.jsx` in `Frontend/src/`.

### How the Frontend Calls the API
1. We use **Axios** (already installed in `Frontend/package.json`) to perform `axios.get(API_URL)`.
2. We manage four standard states using React's `useState`:
   - `data`: Stores the received response object (`{ success: true, count: ..., data: [...] }`).
   - `loading`: Set to `true` while the network request is in flight, and `false` once completed.
   - `error`: Stores any connection or HTTP error message if the call fails.
   - `statusCode`: Stores the HTTP status code (e.g. `200`).
3. The call runs automatically when the page loads via `useEffect(..., [])`, and can also be triggered manually using a **"Re-fetch API"** button.

### Complete Component Code (`Frontend/src/BackendInteraction.jsx`):

```jsx
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";

export default function BackendInteraction() {
  // State variables for API data, loading status, error message, and HTTP status
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusCode, setStatusCode] = useState(null);

  // API endpoint from our Express backend
  const API_URL = "http://localhost:3000/api/students";

  // Function to fetch data from the Express backend
  const fetchStudents = async () => {
    setLoading(true);
    setError(null);

    try {
      // Send GET request to our local Express backend using Axios
      const response = await axios.get(API_URL);

      // Axios automatically parses JSON and places the payload in response.data
      setData(response.data);
      setStatusCode(response.status);
    } catch (err) {
      console.error("Backend fetch error:", err);
      if (err.response) {
        // The server responded with a status outside the 2xx range
        setError(`Backend responded with error: ${err.response.status} ${err.response.statusText}`);
        setStatusCode(err.response.status);
      } else if (err.request) {
        // The request was made but no response was received (e.g. backend server is not running)
        setError("Cannot connect to backend server. Make sure your Express backend is running on http://localhost:3000.");
        setStatusCode(null);
      } else {
        // Something else caused the error
        setError(`Request error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Run once when the component mounts
  useEffect(() => {
    fetchStudents();
  }, []);

  const studentsList = data?.data && Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Navbar />

      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Backend–Frontend Interaction</h1>
        <p className="text-gray-600 mt-1">
          Demonstration of React frontend communicating with our local Express backend API.
        </p>
      </div>

      {/* Endpoint Info Badge */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded">
            GET
          </span>
          <code className="text-sm font-mono text-blue-900">{API_URL}</code>
        </div>
        <button
          onClick={fetchStudents}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-1.5 rounded transition disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Fetching..." : "Re-fetch API"}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="border border-gray-200 bg-white rounded-lg p-8 text-center shadow-sm">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-3"></div>
          <p className="text-gray-600 font-medium">Loading data from backend...</p>
          <p className="text-xs text-gray-400 mt-1">Calling {API_URL}</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="border border-red-200 bg-red-50 rounded-lg p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="text-red-500 text-xl font-bold">⚠️</span>
            <div>
              <h3 className="text-red-800 font-semibold text-lg">Connection Failed</h3>
              <p className="text-red-700 mt-1 text-sm">{error}</p>
              <div className="mt-4 text-xs text-red-600 bg-red-100 p-3 rounded">
                <strong>Troubleshooting Tip:</strong> Open a terminal in the <code>Backend</code> directory and run{" "}
                <code>npm run dev</code> or <code>node index.js</code> to start the Express server.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success State */}
      {!loading && !error && data && (
        <div className="border border-green-200 bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
              <h2 className="text-xl font-semibold text-gray-800">Response Received</h2>
            </div>
            {statusCode && (
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded">
                Status: {statusCode} OK
              </span>
            )}
          </div>

          {/* Formatted Students Display */}
          <div className="bg-gray-50 border rounded p-4 mb-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Students List ({data.count ?? studentsList.length} found):
            </h4>
            {studentsList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {studentsList.map((student) => (
                  <div key={student.id} className="bg-white border rounded p-3 shadow-xs">
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">ID: {student.id}</p>
                    <p className="text-sm text-gray-600">
                      CGPA: <span className="font-medium">{student.cgpa ?? "N/A"}</span>
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No students found.</p>
            )}
          </div>

          {/* Raw JSON Data Preview */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Raw JSON Response:
            </h4>
            <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto font-mono">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

## 5. Configuration

### What is CORS and Why Do We Need It?
When our React app runs at `http://localhost:5173` and requests data from our Express server at `http://localhost:3000`, the browser's security mechanism (**Same-Origin Policy**) flags this as a **Cross-Origin** request because the **ports are different** (`5173` vs `3000`).

Without permission from the backend, the browser will block the response with this console error:
> *Access to XMLHttpRequest at 'http://localhost:3000/...' from origin 'http://localhost:5173' has been blocked by CORS policy.*

### Smallest Necessary Configuration Changes

To ensure reliable communication with zero added dependencies, we applied two minimal configurations:

#### 1. Backend CORS Middleware (`Backend/index.js`)
We added standard HTTP headers directly to Express without installing extra packages:

```javascript
// Enable CORS so the Frontend application can communicate with this API
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});
```

#### 2. Frontend Development Server Proxy (`Frontend/vite.config.js`)
We configured Vite's built-in proxy so requests to `/api` automatically forward to port 3000:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
```

---

## 6. Running Both Projects

Because the frontend and backend are separate applications, you must run both simultaneously in **two separate terminals**.

### Terminal 1 — Start the Backend Server:
Navigate to the `Backend` directory and start Express:

```bash
cd Backend
npm run dev
# or
node index.js
```

You should see:
```
Example app listening on port 3000
```

### Terminal 2 — Start the Frontend Development Server:
Open a second terminal, navigate to the `Frontend` directory, and start Vite:

```bash
cd Frontend
npm run dev
```

*(On Windows PowerShell, if script execution is disabled, run: `npm.cmd run dev`)*

You should see:
```
  VITE v8.3.0  ready in ... ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Verifying the Interaction
1. Open your web browser and navigate to `http://localhost:5173/`.
2. Click **Backend API** in the navigation bar (or visit `http://localhost:5173/backend-interaction`).
3. You will immediately see:
   - A brief loading spinner.
   - Followed by the green **"Response Received"** card showing `Status: 200 OK`.
   - The formatted list of students (`Students List (...) found`) retrieved from the backend.
   - The raw JSON response preview.
4. Click the **"Re-fetch API"** button to see the component re-query the backend in real time!

---

## 7. Rebuilding the Example Step-by-Step

Follow these 6 simple steps to rebuild this interaction from scratch in your own project:

### Step 1: Add the CORS Middleware to the Backend
Open `Backend/index.js` and add the CORS middleware right after `app.use(express.json());`:

```javascript
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});
```

### Step 2: Configure the Proxy in Vite (Optional but Recommended)
Open `Frontend/vite.config.js` and add `server: { proxy: { '/api': { target: 'http://localhost:3000', changeOrigin: true } } }`.

### Step 3: Create the Frontend Component
Create a new file `Frontend/src/BackendInteraction.jsx` and paste the component code from [Section 4](#4-frontend-implementation).

### Step 4: Register the Route in `App.jsx`
Open `Frontend/src/App.jsx`:
1. Import the component at the top:
   ```javascript
   import BackendInteraction from './BackendInteraction'
   ```
2. Add the route inside `<Routes>`:
   ```jsx
   <Route path="/backend-interaction" element={<BackendInteraction />} />
   ```

### Step 5: Add the Navigation Link in `Navbar.jsx`
Open `Frontend/src/components/Navbar.jsx` and add the link inside `<nav>`:
```jsx
<Link to="/backend-interaction">Backend API</Link>
```

### Step 6: Start Both Servers and Test!
Run `node index.js` in `Backend` and `npm run dev` in `Frontend`. Visit `http://localhost:5173/backend-interaction` in your browser.

---

## 8. Troubleshooting

| Symptom / Error | Cause | Solution |
|:---|:---|:---|
| **"Cannot connect to backend server"** / `ERR_CONNECTION_REFUSED` | The Express backend is not running on port 3000. | Open a terminal in `Backend` and run `node index.js` or `npm run dev`. Verify the message `Example app listening on port 3000` appears. |
| **CORS Policy Error** in browser console | The backend is missing CORS headers. | Ensure the CORS middleware is placed in `Backend/index.js` **before** any route definitions (`app.use("/api/students", ...)`). |
| **HTTP 404 Not Found** | The URL path is mistyped. | Verify you are calling `http://localhost:3000/api/students`. Note the `/api/students` prefix mounted in `index.js`. |
| **`npm : File ... cannot be loaded because running scripts is disabled`** (Windows) | PowerShell execution policy prevents running `.ps1` scripts. | Use `npm.cmd run dev` or `npx.cmd vite` instead of `npm`. |
| **JSON parsing error** | Using `fetch()` without calling `.json()`. | We use Axios, which parses JSON automatically into `response.data`. If using `fetch()`, remember: `const data = await response.json()`. |

---

## Summary
You have successfully implemented full-stack communication!
- The **Express backend** serves structured JSON at `GET /api/students`.
- The **React frontend** requests the data using `axios.get()`.
- The application cleanly manages the three essential states of every asynchronous network call: **loading**, **error**, and **success**.
