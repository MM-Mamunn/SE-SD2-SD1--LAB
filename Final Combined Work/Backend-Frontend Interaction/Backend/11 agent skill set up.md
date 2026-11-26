# 11. Agent Skills Setup: Installing, Inspecting, and Configuring Skills for Backend Development

Welcome to this hands-on guide! In our previous lectures, we built an Express backend connected to PostgreSQL using Drizzle ORM, structured our code into routes, controllers, and services, and secured our endpoints with bcrypt password hashing and JWT authentication.

In this lecture, we explore a modern software engineering discipline: **AI Coding Agents** and **Agent Skills**. You will learn:
1. What AI coding agents and Agent Skills are.
2. How skills are installed and organized inside the `.agents` directory.
3. How to inspect and evaluate installed skills to find those relevant to backend engineering.
4. What `AGENTS.md` is and why directory-specific instructions matter.
5. How to build a tailored `backend/AGENTS.md` that guides AI agents in our Express/PostgreSQL stack.
6. The difference between referencing skills versus copying them.
7. How to test and verify that your AI coding agent follows these guidelines.

---

## Table of Contents
1. [Introduction to AI Coding Agents and Skills](#1-introduction)
2. [Understanding the Existing Skill Setup](#2-understanding-the-existing-skill-setup)
3. [Inspecting Available Skills](#3-inspecting-available-skills)
4. [Understanding AGENTS.md](#4-understanding-agentsmd)
5. [Creating backend/AGENTS.md](#5-creating-backendagentsmd)
6. [Understanding Skill References (Referencing vs. Duplicating)](#6-understanding-skill-references)
7. [Testing the Setup](#7-testing-the-setup)
8. [Summary & Next Steps](#8-summary)

---

## 1. Introduction

### What Are AI Coding Agents?
Traditional AI tools (like standard browser chat interfaces or basic inline autocompletion) simply predict the next snippet of text or answer isolated questions. 

An **AI Coding Agent** (such as Google Antigravity, Claude Code, Cursor Agent, or GitHub Copilot Workspace) is an autonomous software assistant that operates directly inside your development environment. A coding agent can:
- Read and search files across your entire project repository.
- Run terminal commands (e.g., installing packages, starting servers, running test suites).
- Create, modify, and delete files.
- Reason through multi-step workflows, debug runtime errors, and verify its own work.

```
┌──────────────────────────────────────────────────────────────┐
│                      AI CODING AGENT                         │
│                                                              │
│  [Reasoning Engine] ──► Reads Files (.js, .env, schema)      │
│                     ──► Executes Shell Commands (npm, git)   │
│                     ──► Edits Code (Routes, Controllers)     │
│                     ──► Verifies Results with Tests          │
└──────────────────────────────────────────────────────────────┘
```

### What Are Agent Skills?
While AI models have broad knowledge of programming, they lack context about *how* your team builds software. By default, an AI agent might:
- Write raw SQL queries vulnerable to SQL injection instead of using your ORM.
- Put database queries directly into route files or controllers.
- Forget to hash passwords with `bcrypt` or sign JWTs securely.
- Write frontend test code when working on a backend API.

**Agent Skills** are modular, structured engineering workflows that teach coding agents specialized procedures. A skill encapsulates:
- Best practices and rules developed by senior engineers.
- Step-by-step procedures for specific tasks (such as API design, database migrations, or security hardening).
- Decision trees, checklists, and anti-patterns to avoid.

### What is a `SKILL.md` File?
Every Agent Skill is packaged in its own directory containing a central file named `SKILL.md`. This file contains two main parts:
1. **YAML Frontmatter:** Metadata enclosed between `---` markers at the top of the file, specifying the skill's unique `name` and a `description` detailing when the agent should trigger it.
2. **Instruction Body:** Markdown documentation detailing the overview, principles, concrete code examples, and step-by-step procedures.

```markdown
---
name: api-and-interface-design
description: Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface.
---

# API and Interface Design
## Overview
...
```

### Why Do Coding Agents Need Development Instructions?
Without explicit instructions, an agent makes assumptions. In our project, we have spent ten lectures establishing a clean, professional architecture:
- Layered separation: `routes/` ➔ `controllers/` ➔ `services/` ➔ `schema.js`.
- PostgreSQL connection via `pg.Pool` wrapped by `drizzle-orm`.
- Security via `bcrypt` password hashing and `jsonwebtoken` verification middleware.

When an agent enters the `backend/` directory, it needs clear boundaries so it maintains this exact architecture rather than inventing its own patterns.

---

## 2. Understanding the Existing Skill Setup

### The Project Skill Directory
At the root of our project, Agent Skills are installed inside the `.agents/` folder:

```
connected-agent/
├── .agents/
│   └── skills/
│       ├── api-and-interface-design/
│       │   └── SKILL.md
│       ├── security-and-hardening/
│       │   ├── references/
│       │   │   └── hardening-patterns.md
│       │   └── SKILL.md
│       └── ... (25 total skills)
├── Backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── index.js
│   └── package.json
├── Frontend/
├── skills-lock.json
└── package.json
```

### How Skills Were Installed (`npx skills experimental_install`)
The skills in this repository were installed using the standard agent skills CLI tool:

```bash
npx skills experimental_install
```

#### What this command did:
1. **Cloned open-source engineering skills:** It downloaded vetted engineering workflows (from repositories like `addyosmani/agent-skills`).
2. **Created the `.agents/skills/` directory:** It unpacked each individual skill into its own subfolder.
3. **Generated `skills-lock.json`:** Similar to `package-lock.json` in Node.js, `skills-lock.json` records the exact Git commit, source repository, and cryptographic SHA-256 hash (`computedHash`) of each installed skill. This ensures that every developer and agent on the team uses the exact same version of every skill.

Here is an excerpt from our project's `skills-lock.json`:

```json
{
  "version": 2,
  "skills": {
    "api-and-interface-design": {
      "source": "addyosmani/agent-skills",
      "commit": "39b723ceebf81474d0557c1fecd01eddab585563",
      "sourceType": "github",
      "skillPath": "skills/api-and-interface-design/SKILL.md",
      "computedHash": "f8cb4ee59fe787bf94bfe40086ca4652d3cb738e16805d10acca2da3b80a001e"
    }
  }
}
```

### Purpose of Skill Files & Supporting Resources
Not all skills are just single text files. A complete skill folder can contain:
- **`SKILL.md`:** The primary instruction file.
- **`references/`:** In-depth technical guides, code snippets, and checklists. For example, `security-and-hardening/references/hardening-patterns.md` contains concrete patterns for SQL injection defense, bcrypt salt rounds, and session security.
- **`scripts/`:** Executable utility scripts. For instance, `constraint-driven-development/scripts/quality-gate.mjs` contains automated code quality checks.

---

## 3. Inspecting Available Skills

Before assigning skills to our backend, we must inspect the installed skills to understand what each one does.

### Terminal Commands to Explore Skills

#### On Windows (PowerShell):
List all installed skills:
```powershell
Get-ChildItem -Path .agents/skills -Directory | Select-Object Name
```

Read the metadata and description from a specific skill:
```powershell
Get-Content .agents/skills/api-and-interface-design/SKILL.md -TotalCount 15
```

List all files (including supporting references and scripts):
```powershell
Get-ChildItem -Path .agents/skills -Recurse -File | Select-Object FullName
```

#### On macOS / Linux (Bash):
List all installed skills:
```bash
ls -1 .agents/skills
```

Read the metadata from a specific skill:
```bash
head -n 15 .agents/skills/api-and-interface-design/SKILL.md
```

Find all reference and script files:
```bash
find .agents/skills -type f
```

---

### Identifying Backend-Related Skills vs. Others

There are **25 skills** installed in our repository. We categorize each skill by examining its `description` and purpose to determine if it belongs in backend development, frontend development, or general project planning.

| Skill Name | Scope | Backend Relevant? | Reason / Responsibility |
|:---|:---|:---:|:---|
| **api-and-interface-design** | Backend / API | **YES** | REST endpoint naming, HTTP verbs, status codes, JSON response envelopes, input validation. |
| **security-and-hardening** | Backend / Security | **YES** | OWASP Top 10, bcrypt password hashing, JWT security, SQL injection defense, secrets handling. |
| **deprecation-and-migration** | Backend / Database | **YES** | Zero-downtime database schema migrations (Expand/Contract), column renames, API deprecation. |
| **performance-optimization** | Backend / Database | **YES** | Query optimization, preventing N+1 queries, indexing, pagination, connection pool management. |
| **observability-and-instrumentation** | Backend / Monitoring | **YES** | Structured logging (JSON format, event names), error tracing, avoiding raw console dumps. |
| **debugging-and-error-recovery** | Backend / Debugging | **YES** | Root cause diagnosis, Stop-the-Line rule, isolating database/API errors, regression guards. |
| **test-driven-development** | Backend / Testing | **YES** | Red-Green-Refactor loop, unit testing services, API integration tests, Prove-It bug fix pattern. |
| **code-review-and-quality** | General / Quality | **YES** | 5-axis review (correctness, readability, architecture, security, performance), layer boundaries. |
| **code-simplification** | General / Refactoring | **YES** | Reducing cyclomatic complexity, early returns, removing dead code without altering behavior. |
| **incremental-implementation** | General / Process | **YES** | Vertical slices (Route ➔ Controller ➔ Service ➔ Database), small testable steps (<100 lines). |
| **source-driven-development** | General / Docs | **YES** | Grounding code decisions in official Express 5.x, Drizzle ORM, and PostgreSQL documentation. |
| **doubt-driven-development** | Backend / Security | **YES** | Adversarial review of high-risk backend code (auth logic, migrations, password handling). |
| **browser-testing-with-devtools** | Frontend | **NO** | Uses Chrome DevTools MCP to inspect DOM, CSS, and browser console. Irrelevant to Express API. |
| **frontend-ui-engineering** | Frontend | **NO** | React/Vue components, web styling, responsive UI, WCAG accessibility. Irrelevant to Express API. |
| **idea-refine** | Ideation | **NO** | Divergent/convergent product brainstorming before requirements exist. |
| **interview-me** | Requirements | **NO** | Interactive question-and-answer interview to extract product ideas from users. |
| **spec-driven-development** | Planning | Neutral | Creating PRD and high-level product specifications. |
| **planning-and-task-breakdown** | Planning | Neutral | Breaking specs into work breakdown structures. |
| **constraint-driven-development** | Quality Bars | Neutral | Setting up `CONSTRAINTS.md` quality bars and thresholds. |
| **context-engineering** | Meta | Neutral | Designing agent context and prompt instructions. |
| **git-workflow-and-versioning** | Git | Neutral | Atomic git commits, branching strategy, semantic versioning. |
| **ci-cd-and-automation** | DevOps | Neutral | Setting up GitHub Actions and automated build pipelines. |
| **shipping-and-launch** | DevOps | Neutral | Deployment checklists and canary release rollouts. |
| **documentation-and-adrs** | Architecture | Neutral | Recording Architecture Decision Records (ADRs). |
| **using-agent-skills** | Meta | Meta | Meta-skill for skill discovery across the entire lifecycle. |

> **Key Rule:** We must **exclude** frontend-only skills (like `browser-testing-with-devtools` and `frontend-ui-engineering`) from our backend instructions to keep the agent focused strictly on backend engineering.

---

## 4. Understanding AGENTS.md

### What is `AGENTS.md`?
`AGENTS.md` is a specialized markdown file placed in a repository that serves as the **operational rulebook** for AI coding agents. When an AI agent starts a session or works inside a directory, it reads `AGENTS.md` to learn:
- What technical stack the project uses.
- How code must be structured.
- What conventions, naming rules, and patterns must be followed.
- Which specific engineering skills and references apply to its work.

### Repository-Level vs. Directory-Level Instructions
Modern software projects often house both frontend and backend code within the same repository (monorepos or full-stack projects):

```
connected-agent/
├── AGENTS.md             <── Global / repository-level rules (git, monorepo standards)
├── Frontend/
│   └── AGENTS.md         <── Frontend-specific rules (React, CSS, accessibility, DevTools)
└── Backend/
    └── AGENTS.md         <── Backend-specific rules (Express, Drizzle, PostgreSQL, JWT)
```

- **Repository-Level (`/AGENTS.md`):** Defines global guidelines that apply everywhere (commit messages, branching, overall project architecture).
- **Directory-Level (`backend/AGENTS.md`):** Focuses exclusively on the backend context. When an agent edits `backend/controllers/student.controller.js`, it only needs backend rules—not frontend UI component rules. This prevents confusion, reduces context window clutter, and ensures consistent backend patterns.

---

## 5. Creating `backend/AGENTS.md`

We have created `backend/AGENTS.md` to establish strict guidelines for our Express, PostgreSQL, and Drizzle ORM backend.

### How Relevant Backend Skills Were Selected
We selected the skills that directly address the responsibilities of our backend layers:
1. **Routing & Endpoints:** `api-and-interface-design` dictates REST verbs, status codes, and JSON response shapes.
2. **Security & Passwords:** `security-and-hardening` dictates how we hash passwords with `bcrypt`, sign tokens with `jsonwebtoken`, and prevent SQL injection.
3. **Database & Schema:** `deprecation-and-migration` provides the Expand/Contract zero-downtime migration pattern for Drizzle ORM.
4. **Performance:** `performance-optimization` prevents N+1 query loops and enforces pagination and database indexing.
5. **Quality & Clean Code:** `code-review-and-quality` and `code-simplification` enforce our three-layer architecture and early return patterns.
6. **Testing & Bugs:** `test-driven-development` and `debugging-and-error-recovery` enforce the Red-Green-Refactor loop and Stop-the-Line bug triage.

### Complete Content of `backend/AGENTS.md`

Below is the complete, working content of `backend/AGENTS.md`:

```markdown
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
```

### Explanation of Key Sections
1. **Stack Overview:** Explicitly declares that we are using Node.js ES Modules (`import/export`, not `require`), Express 5.x, Drizzle ORM, and PostgreSQL.
2. **Layer Separation:** Gives unambiguous instructions on what belongs where. An agent is explicitly forbidden from running SQL queries inside controllers or manipulating `res` inside services.
3. **Skill References:** Links directly to the relevant skills installed in `.agents/skills/` using relative markdown links (e.g., `[api-and-interface-design](../.agents/skills/api-and-interface-design/SKILL.md)`).
4. **Verification Checklist:** Acts as a quality gate before the agent marks any backend task as complete.

---

## 6. Understanding Skill References

### Referencing vs. Copying
When configuring `AGENTS.md`, developers sometimes make the mistake of copying and pasting the entire text of every skill directly into `AGENTS.md`. **This should always be avoided.**

| Aspect | Copying Full Contents into AGENTS.md | Referencing via Markdown Links (Recommended) |
|:---|:---|:---|
| **Context Window Size** | Bloats context with tens of thousands of tokens on every single prompt. | Consumes negligible context (~1-2 KB); loads skills only on demand. |
| **Maintenance** | When a skill is updated via `npx skills`, copied text becomes stale or out-of-sync. | Always points to the active, installed skill file in `.agents/skills/`. |
| **Agent Focus** | High risk of hallucination or diluting key instructions due to prompt clutter. | The agent sees high-level backend rules first, then reads detailed skill files when performing that specific task. |
| **Modularity** | Monolithic and unmaintainable. | Clean separation: `AGENTS.md` holds local stack rules; skills hold general engineering techniques. |

### How Agents Discover and Use Referenced Skills
AI coding agents are tool-equipped: they have file-reading capabilities (`read_file`).
1. When an agent opens `backend/AGENTS.md`, it reads:
   ```markdown
   > **Skill Reference:** [security-and-hardening](../.agents/skills/security-and-hardening/SKILL.md)
   ```
2. Because markdown links use relative paths, the agent resolves `../.agents/skills/security-and-hardening/SKILL.md`.
3. When the agent is tasked with writing an authentication feature, it navigates to that path and reads the exact security guidelines and code examples needed.

---

## 7. Testing the Setup

After creating `backend/AGENTS.md`, we must verify that:
1. All referenced paths physically exist on disk.
2. An AI coding agent correctly reads and follows the instructions.

### 1. Verifying Referenced Skill Paths

We can test the relative paths directly from the `Backend` directory using the terminal.

#### On Windows (PowerShell):
Run this PowerShell command from the project root:
```powershell
$paths = @(
    "Backend/../.agents/skills/api-and-interface-design/SKILL.md",
    "Backend/../.agents/skills/security-and-hardening/SKILL.md",
    "Backend/../.agents/skills/security-and-hardening/references/hardening-patterns.md",
    "Backend/../.agents/skills/performance-optimization/SKILL.md",
    "Backend/../.agents/skills/performance-optimization/references/optimization-patterns.md",
    "Backend/../.agents/skills/deprecation-and-migration/SKILL.md",
    "Backend/../.agents/skills/observability-and-instrumentation/SKILL.md",
    "Backend/../.agents/skills/test-driven-development/SKILL.md",
    "Backend/../.agents/skills/debugging-and-error-recovery/SKILL.md",
    "Backend/../.agents/skills/code-review-and-quality/SKILL.md",
    "Backend/../.agents/skills/code-simplification/SKILL.md",
    "Backend/../.agents/skills/incremental-implementation/SKILL.md",
    "Backend/../.agents/skills/source-driven-development/SKILL.md",
    "Backend/../.agents/skills/doubt-driven-development/SKILL.md"
)
foreach ($p in $paths) {
    [PSCustomObject]@{ Path = $p; Exists = (Test-Path $p) }
}
```

#### On macOS / Linux (Bash):
```bash
cd Backend
paths=(
    "../.agents/skills/api-and-interface-design/SKILL.md"
    "../.agents/skills/security-and-hardening/SKILL.md"
    "../.agents/skills/security-and-hardening/references/hardening-patterns.md"
    "../.agents/skills/performance-optimization/SKILL.md"
    "../.agents/skills/performance-optimization/references/optimization-patterns.md"
    "../.agents/skills/deprecation-and-migration/SKILL.md"
    "../.agents/skills/observability-and-instrumentation/SKILL.md"
    "../.agents/skills/test-driven-development/SKILL.md"
    "../.agents/skills/debugging-and-error-recovery/SKILL.md"
    "../.agents/skills/code-review-and-quality/SKILL.md"
    "../.agents/skills/code-simplification/SKILL.md"
    "../.agents/skills/incremental-implementation/SKILL.md"
    "../.agents/skills/source-driven-development/SKILL.md"
    "../.agents/skills/doubt-driven-development/SKILL.md"
)
for p in "${paths[@]}"; do
    if [ -f "$p" ]; then
        echo "✅ Exists: $p"
    else
        echo "❌ Missing: $p"
    fi
done
```

All paths should return `True` or `✅ Exists`.

---

### 2. Checking Agent Compliance with Example Prompts

To test whether your coding agent adheres to `backend/AGENTS.md`, try testing it with prompts designed to probe its compliance.

#### Test Prompt 1: Layer Separation and Architecture
> *"Create a new endpoint `POST /api/courses` that accepts `title` and `code`, creates a course in the database using Drizzle ORM, and returns the created course."*

**What to verify in the agent's output:**
- [ ] Did it create `course.route.js` in `routes/`?
- [ ] Did it create `course.controller.js` in `controllers/` to handle `req` and `res`?
- [ ] Did it create `course.service.js` in `services/` to execute `db.insert(courseTable).values(...)`?
- [ ] Did it return HTTP status code `201 Created` with `{ success: true, data: ... }`?
- [ ] Did it keep database queries completely out of the controller?

#### Test Prompt 2: Security & Password Hashing
> *"Create an admin registration endpoint `POST /api/auth/register-admin` that registers a new user with the admin role."*

**What to verify in the agent's output:**
- [ ] Did it hash the password using `bcrypt.hash(password, 10)` before storing it?
- [ ] Did it check if the email already exists and return HTTP `409 Conflict` if duplicate?
- [ ] Did it avoid returning the hashed password in the response object?
- [ ] Did it validate input fields before sending them to the service layer?

#### Test Prompt 3: Performance & Preventing N+1 Queries
> *"Add an endpoint `GET /api/orders/with-users` that retrieves orders along with the user details for each order."*

**What to verify in the agent's output:**
- [ ] Did it avoid running a database query inside a loop (`for` or `map`)?
- [ ] Did it use a single SQL `JOIN` or Drizzle relational query to fetch the combined data in one query?
- [ ] Did it implement pagination (`limit` and `offset`) for the order collection?

---

## 8. Summary

In this lecture, we learned how to bridge AI coding agents with professional software engineering practices:

1. **AI Coding Agents** can autonomously read, edit, and test code across our repository, but they require explicit instructions to produce high-quality, architecturally compliant code.
2. **Agent Skills** are standardized, reusable packages of engineering best practices installed in `.agents/skills/` via `npx skills experimental_install` and tracked in `skills-lock.json`.
3. By inspecting the 25 installed skills, we distinguished between **backend-relevant skills** (API design, security, database migrations, query optimization, TDD) and **frontend-only skills** (browser testing, UI layout).
4. We created **`backend/AGENTS.md`**, establishing:
   - Clear stack declaration (Express 5.x, Node.js ES Modules, PostgreSQL, Drizzle ORM).
   - Strict three-layer architecture (routes ➔ controllers ➔ services ➔ database).
   - Direct relative links to relevant skill files.
   - Pre-commit verification checklist.
5. We learned why **referencing skills** is superior to copy-pasting their contents—preserving context tokens, preventing documentation drift, and allowing lazy-loading.
6. We validated our setup by verifying file paths and testing the agent with architectural and security prompts.

### Practice Exercise for Students
Now that you have configured `backend/AGENTS.md`, try applying the same process to the `Frontend` directory:
1. Inspect the skills in `.agents/skills/` to select the ones relevant to the frontend (e.g., `frontend-ui-engineering`, `browser-testing-with-devtools`, `performance-optimization`, `code-simplification`).
2. Create `Frontend/AGENTS.md` with frontend-specific stack information and guidelines (component structure, state management, styling, and accessibility standards).
3. Verify that your frontend agent produces clean, accessible components following your guidelines!
