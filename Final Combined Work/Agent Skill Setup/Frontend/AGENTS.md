# Frontend Development Guidelines & Agent Instructions

This document defines the architecture standards, coding rules, and skill references for developing inside the `Frontend` directory. AI coding agents working on this frontend must adhere to these instructions.

---

## 1. Project & Stack Overview

- **Framework / UI Library:** React 19 (`react`, `react-dom`)
- **Build Tool & Dev Server:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`)
- **Routing:** React Router 7 (`react-router-dom`)
- **HTTP Client:** Axios (`axios`)
- **Linting & Code Quality:** ESLint 10 (`eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Language & Modules:** JavaScript / JSX (ES Modules, `"type": "module"`)

---

## 2. Component Architecture & Directory Structure

Follow the established component structure and modular patterns. Keep components focused, reusable, and clearly separated by concern:

```
Frontend/
├── index.html                # Single-page application root HTML
├── vite.config.js            # Vite configuration with React & Tailwind plugins
├── eslint.config.js          # ESLint configuration and hooks rules
├── package.json              # Frontend scripts and dependencies
├── src/
│   ├── main.jsx              # Application mount point (createRoot, BrowserRouter)
│   ├── App.jsx               # Top-level routing (<Routes>, <Route>) and main layout
│   ├── index.css             # Global stylesheet importing Tailwind CSS (@import "tailwindcss";)
│   ├── App.css               # Application-level styling rules
│   ├── assets/               # Static assets (images, SVGs, media)
│   ├── components/           # Reusable presentational components
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Footer.jsx        # Footer component
│   │   └── UserProfile.jsx   # Modular profile presentation card
│   ├── group1/               # Feature / page views (Home, About)
│   │   ├── Home.jsx
│   │   └── About.jsx
│   ├── group2/               # Protected or dashboard views
│   │   └── Dashboard.jsx
│   └── ...                   # Educational / feature examples (useState, Axios API, etc.)
```

### Layer & Component Responsibilities

1. **Mounting & Routing (`src/main.jsx`, `src/App.jsx`):**
   - `main.jsx` wraps `<App />` in `<BrowserRouter>`.
   - `App.jsx` defines route paths and associates them with view components using `<Routes>` and `<Route>`.
   - Keep routing definitions declarative and centralized.

2. **Presentational Components (`src/components/`):**
   - Accept data and callbacks via `props`.
   - Focus on visual rendering and user interactions.
   - Reusable across different pages and layouts.
   - Do not tie presentational components directly to global page routing.

3. **Views & Pages (`src/group1/`, `src/group2/`, etc.):**
   - Serve as top-level route destinations.
   - Assemble reusable components into complete page layouts.
   - Manage page-level state or coordinate API calls.

4. **API & Data Fetching (`axios`):**
   - Manage data fetching lifecycles: **Loading**, **Success / Data**, and **Error**.
   - Parse responses cleanly (Axios exposes payload at `response.data`).
   - Never leave asynchronous errors unhandled; always provide user-facing feedback.

---

## 3. Referenced Agent Skills & Operating Rules

The following skills from `.agents/skills/` govern frontend development. Always consult and follow their guidelines:

### A. UI Engineering & Component Architecture
> **Skill Reference:** [frontend-ui-engineering](../.agents/skills/frontend-ui-engineering/SKILL.md)

- **Composition Over Deep Props:** Prefer composable components over bloated components with dozens of configuration flags.
- **Separation of Concerns:** Separate data fetching logic from UI presentation. Use container patterns or custom hooks for data fetching, passing clean data down to display components.
- **Accessibility (WCAG Compliance):**
  - Use semantic HTML tags (`<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, `<article>`).
  - Use `<button>` for clickable actions and `<Link>` or `<a>` for navigation. Never place `onClick` on non-interactive `<div>` or `<span>` without keyboard handlers and role attributes.
  - Include accessible names (`aria-label`) for icon-only buttons.
  - Always provide meaningful `alt` text for images.
- **Responsive Layouts with Tailwind CSS:**
  - Build mobile-first using Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`).
  - Use flexbox (`flex`, `items-center`, `justify-between`) and CSS grid (`grid`, `grid-cols-*`) for predictable alignment.
- **List Rendering & Keys:**
  - Always provide a stable, unique `key` prop when mapping over arrays (e.g., `key={student.id}`).
  - Never use the array index as a key for lists that can be reordered, filtered, added to, or deleted.

### B. Browser Testing & Runtime Inspection
> **Skill Reference:** [browser-testing-with-devtools](../.agents/skills/browser-testing-with-devtools/SKILL.md)

- **Runtime Verification:** Do not assume a component renders properly solely from static code. Verify live browser execution.
- **Console Hygiene:** Check Chrome DevTools Console to ensure zero errors, zero unhandled promise rejections, and zero React warnings (e.g., unique key warnings, controlled vs. uncontrolled input warnings).
- **Network Request Inspection:** Verify API requests in the Network panel. Confirm correct HTTP methods, URL endpoints, request headers (`Authorization`, `Content-Type`), and response envelopes.
- **DOM & Style Inspection:** Verify computed styles and element bounding boxes to prevent overflow, misaligned flex containers, or clipping.

### C. API Consumption & State Lifecycle
> **Skill Reference:** [api-and-interface-design](../.agents/skills/api-and-interface-design/SKILL.md)

- **Tri-State Data Fetching:** Always handle the three core states of asynchronous data:
  1. *Loading:* Display a loading spinner, skeleton, or clear progress indicator while fetching.
  2. *Error:* Display a clear, user-friendly error message with a retry option if the request fails.
  3. *Success / Empty:* Display the rendered data, or an empty state message if the result list is empty.
- **Standard Response Envelopes:**
  - The backend returns standard envelopes: `{ success: true, data: [...] }` or `{ success: false, message: "..." }`.
  - With Axios, access the server payload at `response.data`. Check `response.data.success` and access the inner payload at `response.data.data`.
- **Async Cleanup:** Prevent memory leaks or state updates on unmounted components by handling abort controllers or cancellation flags when using `useEffect`.

### D. Performance & Render Optimization
> **Skill Reference:** [performance-optimization](../.agents/skills/performance-optimization/SKILL.md)  
> **Patterns Reference:** [optimization-patterns](../.agents/skills/performance-optimization/references/optimization-patterns.md)

- **Prevent Unnecessary Re-Renders:**
  - Do not duplicate data in state if it can be computed/derived during render.
  - Keep state as close as possible to the components that need it (colocation).
  - Ensure correct dependency arrays for `useEffect`, `useCallback`, and `useMemo`.
- **Code Splitting & Lazy Loading:**
  - For large routes or heavy views, use `React.lazy()` and `<Suspense fallback={<Loading />}>` to keep the initial JavaScript bundle lean.
- **Asset Optimization:**
  - Store SVGs and vector icons in `src/assets/`.
  - Use appropriate image formats and dimensions to minimize layout shifts (CLS) and maximize Largest Contentful Paint (LCP) performance.

### E. Security & Client Hardening
> **Skill Reference:** [security-and-hardening](../.agents/skills/security-and-hardening/SKILL.md)  
> **Patterns Reference:** [hardening-patterns](../.agents/skills/security-and-hardening/references/hardening-patterns.md)

- **Cross-Site Scripting (XSS) Prevention:**
  - Never use `dangerouslySetInnerHTML` unless input is thoroughly sanitized with a trusted library.
  - React escapes values rendered inside `{}` by default—keep this protection intact.
- **Token Handling & Authentication:**
  - When storing JWT authentication tokens, avoid exposing them to third-party scripts.
  - Attach tokens to Axios requests via request interceptors or standard headers (`Authorization: Bearer <token>`).
  - Clear authentication tokens and reset application state upon logout or upon receiving HTTP `401 Unauthorized`.
- **Form Input Sanitization:**
  - Trim and validate form inputs on the client before submission to give instant user feedback, while expecting backend validation as the authoritative gate.

### F. Error Recovery & Debugging
> **Skill Reference:** [debugging-and-error-recovery](../.agents/skills/debugging-and-error-recovery/SKILL.md)

- **The Stop-the-Line Rule:** If a rendering error or React runtime crash occurs, stop adding new features immediately.
- **Systematic UI Triage:**
  1. *Reproduce:* Identify the user action or state change triggering the failure.
  2. *Diagnose:* Inspect React error overlays, component hierarchy, props, and network payloads.
  3. *Fix:* Address the root cause (e.g., null check on uninitialized data, improper state update).
  4. *Guard:* Add defensive checks (e.g., optional chaining `data?.items?.map(...)`) or tests.
- **Graceful Error Degradation:** Use React Error Boundaries around major views to prevent a localized error from breaking the entire page.

### G. Testing & Quality Assurance
> **Skill Reference:** [test-driven-development](../.agents/skills/test-driven-development/SKILL.md)

- **Behavior-Driven Component Testing:** Test components from the user's perspective (rendered text, button clicks, form submissions) rather than testing internal implementation details.
- **The Red-Green-Refactor Loop:** Write tests reproducing a reported bug before fixing the component code.
- **Mock External Calls:** Mock Axios API requests in component tests to ensure fast, deterministic test suites.

### H. Code Review & Simplification
> **Skill Reference:** [code-review-and-quality](../.agents/skills/code-review-and-quality/SKILL.md)  
> **Simplification Reference:** [code-simplification](../.agents/skills/code-simplification/SKILL.md)

- **Five-Axis UI Review:** Review every component against *Correctness*, *Accessibility*, *Readability*, *Architecture*, and *Performance*.
- **Early Returns for State:** Use early returns for loading and error conditions to keep JSX flat and readable:
  ```jsx
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  return <DataDisplay items={data} />;
  ```
- **Custom Hooks Extraction:** When component state logic grows beyond simple local toggles, extract it into a dedicated custom hook (`useXxx`).
- **Dead Code Removal:** Regularly remove unused imports, abandoned state variables, commented-out JSX, and obsolete CSS classes.

### I. Source-Driven Grounding
> **Skill Reference:** [source-driven-development](../.agents/skills/source-driven-development/SKILL.md)

- Ground all implementation decisions in official, up-to-date documentation:
  - React 19 documentation (modern hooks, concurrent rendering).
  - Vite 8 documentation (build plugins, asset handling, environment variables `import.meta.env`).
  - Tailwind CSS v4 documentation (new CSS-first configuration and utility directives).
  - React Router 7 documentation (declarative routing, navigation hooks `useNavigate`, `useLocation`).

---

## 4. Pre-Commit / Verification Checklist

Before finishing any task in the frontend:
- [ ] Do all components adhere to single responsibility and composition principles?
- [ ] Are all asynchronous requests handled with explicit Loading, Error, and Success states?
- [ ] Are mapped list items provided with a unique, stable `key` (not index for dynamic lists)?
- [ ] Are interactive elements fully accessible via keyboard, with semantic tags and `aria` labels where needed?
- [ ] Are Tailwind CSS utility classes used cleanly and responsive across screen sizes?
- [ ] Is data extracted properly from Axios responses (`response.data`) matching backend envelopes?
- [ ] Are auth tokens handled securely with `Bearer` headers and cleared on logout?
- [ ] Are there zero console errors, warnings, or unhandled promise rejections in the browser?
- [ ] Does `npm run build` succeed without errors or unresolved imports?
- [ ] Does `npm run lint` pass without unhandled lint errors?
