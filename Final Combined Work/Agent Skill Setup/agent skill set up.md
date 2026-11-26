# 11. Agent Skills Setup: Installing, Inspecting, and Configuring Skills for Full-Stack Development

Welcome to this comprehensive hands-on guide! In our full-stack course, we have built two distinct applications inside our project:
1. **A Backend API:** Built with Node.js, Express.js 5.x, PostgreSQL, Drizzle ORM, bcrypt password hashing, and JWT authentication.
2. **A Frontend Single-Page App (SPA):** Built with React 19, Vite 8, Tailwind CSS v4, React Router 7, and Axios.

In this lecture, we introduce a modern software engineering discipline: **AI Coding Agents** and **Agent Skills**. You will learn:
1. What AI coding agents and Agent Skills are.
2. How skills are installed and organized inside the `.agents/skills` directory.
3. How to inspect and evaluate installed skills to determine which apply to the backend, frontend, or project root.
4. What `AGENTS.md` is and why a **hierarchical (scoped)** instruction system is superior to a single monolithic prompt.
5. The complete configuration of **Root `AGENTS.md`**, **`Backend/AGENTS.md`**, and **`Frontend/AGENTS.md`**.
6. The critical difference between referencing skills via relative markdown links versus copy-pasting their contents.
7. How students can test, verify, and prove that AI coding agents follow these rules.

---

## Table of Contents
1. [Introduction to AI Coding Agents and Skills](#1-introduction)
2. [Understanding the Existing Skill Setup](#2-understanding-the-existing-skill-setup)
3. [Inspecting and Categorizing Available Skills](#3-inspecting-and-categorizing-available-skills)
4. [The Hierarchical AGENTS.md Architecture](#4-the-hierarchical-agentsmd-architecture)
5. [Understanding Skill References (Referencing vs. Copying)](#5-understanding-skill-references)
6. [Step-by-Step Configuration of AGENTS.md Files](#6-step-by-step-configuration-of-agentsmd-files)
   - [A. Root AGENTS.md](#a-root-agentsmd)
   - [B. Backend/AGENTS.md](#b-backendagentsmd)
   - [C. Frontend/AGENTS.md](#c-frontendagentsmd)
7. [Testing and Verifying the Setup](#7-testing-and-verifying-the-setup)
   - [Automated Path Verification Scripts](#1-automated-path-verification-scripts)
   - [Interactive Agent Testing with Example Prompts](#2-interactive-agent-testing-with-example-prompts)
8. [Summary & Checklist for Students](#8-summary--checklist-for-students)

---

## 1. Introduction

### What Are AI Coding Agents?
Traditional AI tools (such as web chat interfaces or basic inline autocomplete) only predict text or generate snippets in isolation. They do not know about your project files, cannot run tests, and cannot verify whether their code actually compiles.

An **AI Coding Agent** (such as Google Antigravity, Claude Code, or Cursor Agent) is an autonomous software assistant running directly in your developer workspace. A coding agent can:
- **Inspect the codebase:** Read, search, and navigate across files and directories.
- **Run terminal commands:** Execute `npm run build`, `npm test`, database migrations, or linting.
- **Create and edit code:** Modify routes, write React components, update database schemas, and create tests.
- **Self-correct and debug:** Analyze build errors or failing tests and iterate until the solution works.

```
┌─────────────────────────────────────────────────────────────────┐
│                       AI CODING AGENT                           │
│                                                                 │
│  [Reasoning Engine] ──► Reads Files (React, Express, Schemas)   │
│                     ──► Runs Terminal Commands (npm, vite, git) │
│                     ──► Modifies Code across Backend & Frontend │
│                     ──► Verifies Results via Tests & DevTools   │
└─────────────────────────────────────────────────────────────────┘
```

### What Are Agent Skills?
While large language models are trained on billions of lines of public code, they do not inherently know the conventions or quality standards of *your* project. Left unguided, an AI agent might:
- Write raw SQL strings vulnerable to SQL injection instead of using Drizzle ORM.
- Put database queries directly into route handlers or controllers instead of services.
- Write inline CSS or use obsolete libraries instead of our Tailwind CSS v4 setup.
- Mix frontend DOM testing logic into backend API tasks.

**Agent Skills** are modular, structured engineering workflows that teach coding agents specialized procedures. A skill encapsulates:
- Best practices and patterns developed by senior engineers.
- Concrete procedures for specific tasks (e.g., API design, component architecture, database migrations).
- Checklists and anti-patterns to avoid.

### What is a `SKILL.md` File?
Every Agent Skill is packaged in its own directory containing a central file named `SKILL.md`. This file contains two essential parts:
1. **YAML Frontmatter:** Metadata enclosed between `---` markers at the top of the file, specifying the skill's unique `name` and a `description` detailing when the agent should trigger it.
2. **Instruction Body:** Markdown documentation detailing the overview, principles, concrete code examples, and step-by-step procedures.

```markdown
---
name: frontend-ui-engineering
description: Builds production-quality, accessible, responsive user-facing UIs. Use when building or modifying interfaces and pages, creating components, implementing layouts, meeting WCAG accessibility requirements, managing state, or when the output needs to look and feel production-quality rather than AI-generated.
---

# Frontend UI Engineering
## Overview
...
```

---

## 2. Understanding the Existing Skill Setup

### The Project Skill Directory
In our repository, Agent Skills are installed inside the root `.agents/` folder:

```
connected-agent/
├── .agents/
│   └── skills/
│       ├── api-and-interface-design/
│       │   └── SKILL.md
│       ├── frontend-ui-engineering/
│       │   └── SKILL.md
│       ├── browser-testing-with-devtools/
│       │   └── SKILL.md
│       ├── security-and-hardening/
│       │   ├── references/
│       │   │   └── hardening-patterns.md
│       │   └── SKILL.md
│       └── ... (25 total skills)
├── Backend/                  # Express + PostgreSQL + Drizzle ORM
├── Frontend/                 # React 19 + Vite 8 + Tailwind CSS v4
├── skills-lock.json          # Skill dependency lockfile
└── AGENTS.md                 # Root-level agent instructions
```

### How Skills Were Installed (`npx skills experimental_install`)
The skills in this repository were installed using the standard agent skills CLI tool:

```bash
npx skills experimental_install
```

#### What this command did:
1. **Cloned vetted open-source engineering skills:** It downloaded proven engineering workflows from curated repositories (such as `addyosmani/agent-skills`).
2. **Created `.agents/skills/`:** It unpacked each individual skill into its own dedicated subfolder.
3. **Generated `skills-lock.json`:** Similar to `package-lock.json` in Node.js, `skills-lock.json` records the exact Git commit, source repository, and cryptographic SHA-256 hash (`computedHash`) of each installed skill. This guarantees that all team members and agents use identical skill definitions.

Excerpt from `skills-lock.json`:
```json
{
  "version": 2,
  "skills": {
    "frontend-ui-engineering": {
      "source": "addyosmani/agent-skills",
      "commit": "39b723ceebf81474d0557c1fecd01eddab585563",
      "sourceType": "github",
      "skillPath": "skills/frontend-ui-engineering/SKILL.md",
      "computedHash": "1bea3daa371bfb466445f5a33ee063f2aadf27469b2308a340e803398bcb4251"
    }
  }
}
```

### Purpose of Skill Files & Supporting Resources
A skill directory is not just documentation; it often contains supplementary resources:
- **`SKILL.md`:** The primary instruction file.
- **`references/`:** In-depth technical guides, code snippets, and checklists (e.g., `security-and-hardening/references/hardening-patterns.md`).
- **`scripts/`:** Executable automation scripts (e.g., `constraint-driven-development/scripts/quality-gate.mjs`).

---

## 3. Inspecting and Categorizing Available Skills

Before assigning skills to our workspaces, we must inspect the installed skills to understand their capabilities.

### Terminal Commands to Explore Skills

#### On Windows (PowerShell):
List all installed skills:
```powershell
Get-ChildItem -Path .agents/skills -Directory | Select-Object Name
```

Inspect the description of any skill:
```powershell
Get-Content .agents/skills/frontend-ui-engineering/SKILL.md -TotalCount 15
```

#### On macOS / Linux (Bash):
List all installed skills:
```bash
ls -1 .agents/skills
```

Inspect the description of any skill:
```bash
head -n 15 .agents/skills/frontend-ui-engineering/SKILL.md
```

---

### Categorizing the 25 Installed Skills

By inspecting the metadata of each installed skill, we categorize them into **Backend**, **Frontend**, **Project-Wide**, and **Ideation / Requirements**:

| Skill Name | Scope | Where Referenced? | Responsibility / Use Case |
|:---|:---|:---:|:---|
| **frontend-ui-engineering** | Frontend | `Frontend/AGENTS.md` | React 19 components, Tailwind responsive layout, WCAG accessibility, container/presentation pattern. |
| **browser-testing-with-devtools** | Frontend | `Frontend/AGENTS.md` | Chrome DevTools MCP, DOM inspection, React console error checks, network monitoring. |
| **api-and-interface-design** | Full-Stack | `Backend/` & `Frontend/` | **Backend:** REST naming, HTTP verbs, status codes. **Frontend:** Axios data consumption, response envelopes. |
| **security-and-hardening** | Full-Stack | `Backend/` & `Frontend/` | **Backend:** bcrypt, JWT, SQL injection defense. **Frontend:** XSS defense, token storage, input sanitization. |
| **performance-optimization** | Full-Stack | `Backend/` & `Frontend/` | **Backend:** Query indexing, N+1 prevention. **Frontend:** Render optimization, code splitting, lazy loading. |
| **debugging-and-error-recovery** | Full-Stack | `Backend/` & `Frontend/` | Root-cause triage, Stop-the-Line rule, isolating database or React rendering errors. |
| **test-driven-development** | Full-Stack | `Backend/` & `Frontend/` | Red-Green-Refactor loop, service unit tests, React component behavior testing. |
| **code-review-and-quality** | Full-Stack | `Backend/` & `Frontend/` | Five-axis code review (Correctness, Readability, Architecture, Security, Performance). |
| **code-simplification** | Full-Stack | `Backend/` & `Frontend/` | Reducing cyclomatic complexity, early returns, removing dead code without changing behavior. |
| **source-driven-development** | Full-Stack | `Backend/` & `Frontend/` | Grounding code in official docs (Express 5, Drizzle, PostgreSQL, React 19, Tailwind CSS v4, Vite 8). |
| **deprecation-and-migration** | Backend | `Backend/AGENTS.md` | Zero-downtime database migrations (Expand/Contract pattern) with Drizzle Kit. |
| **observability-and-instrumentation** | Backend | `Backend/AGENTS.md` | Structured server logging, error tracing, avoiding raw console dumps in production. |
| **doubt-driven-development** | Backend | `Backend/AGENTS.md` | Adversarial review of high-risk backend code (auth, migrations, password handling). |
| **git-workflow-and-versioning** | Project-Wide | Root `AGENTS.md` | Atomic git commits, branching conventions, semantic versioning. |
| **planning-and-task-breakdown** | Project-Wide | Root `AGENTS.md` | Work breakdown structures, task ordering, estimating scope. |
| **spec-driven-development** | Project-Wide | Root `AGENTS.md` | Drafting PRDs and feature specifications before implementation. |
| **ci-cd-and-automation** | Project-Wide | Root `AGENTS.md` | Setting up automated build pipelines, GitHub Actions, and quality gates. |
| **shipping-and-launch** | Project-Wide | General Reference | Production pre-launch checklists, deployment strategies, and rollback plans. |
| **documentation-and-adrs** | Architecture | General Reference | Recording Architecture Decision Records (ADRs) and preventing documentation drift. |
| **constraint-driven-development** | Quality Bars | General Reference | Enforcing quality bars and preventing agents from quietly suppressing warnings or skipping tests. |
| **context-engineering** | Meta | General Reference | Optimizing agent context windows and system prompt setup. |
| **idea-refine** | Ideation | Ideation Phase | Divergent and convergent brainstorming before requirements exist. |
| **interview-me** | Requirements | Requirements Phase | Interactive question-and-answer interview to clarify ambiguous requirements. |
| **incremental-implementation** | Process | `Backend/AGENTS.md` | Delivering changes in small, testable vertical slices (<100 lines). |
| **using-agent-skills** | Meta | Meta-Discovery | Meta-skill that governs how skills are discovered and invoked. |

> **The Golden Rule of Scoping:**
> Never tell a backend agent about browser DOM inspection, and never tell a frontend agent about PostgreSQL migration tables. Scoping instructions to the active workspace keeps the agent focused, prevents hallucinations, and saves context window space.

---

## 4. The Hierarchical AGENTS.md Architecture

### How Hierarchical Instructions Work
In a full-stack project, storing all rules in a single file creates a bloated document where frontend and backend rules compete for attention. 

Instead, we use a **three-tier hierarchical instruction system**:

```
connected-agent/
│
├── AGENTS.md                  ◄── Tier 1: Root / Global Instructions
│   (Project overview, directory mapping, scope awareness, project-wide skills)
│
├── Backend/
│   └── AGENTS.md              ◄── Tier 2: Backend-Specific Instructions
│       (Express 5, PostgreSQL, Drizzle ORM, 3-layer architecture, backend skills)
│
└── Frontend/
    └── AGENTS.md              ◄── Tier 3: Frontend-Specific Instructions
        (React 19, Vite 8, Tailwind v4, Axios lifecycle, frontend skills)
```

### Why This Structure Works:
1. **Scope Awareness:** When an agent works inside `Backend/`, it loads `Backend/AGENTS.md` and only cares about routes, controllers, and services. When it enters `Frontend/`, it loads `Frontend/AGENTS.md` and focuses on components, hooks, and responsive design.
2. **Context Window Efficiency:** Rather than loading 50 pages of instructions into memory on every user request, the agent loads only the relevant subset needed for the current task.
3. **Consistency:** Both frontend and backend instructions share the same structure: Stack Overview ➔ Architecture & Directories ➔ Skill References ➔ Verification Checklist.

---

## 5. Understanding Skill References

### Referencing vs. Copying
When configuring `AGENTS.md`, students often ask: *"Why don't we copy the full text of each skill into `AGENTS.md`?"*

Here is why **referencing via relative markdown links** is the professional industry standard:

| Comparison Metric | Copying Full Skill Contents | Referencing via Markdown Links (Our Approach) |
|:---|:---|:---|
| **Context Window Consumption** | Consumes tens of thousands of tokens on every single turn (~50KB+). | Consumes negligible context (~1-2KB); loads skills only on demand. |
| **Maintenance & Drift** | When a skill updates via `npx skills`, the copied text becomes obsolete. | Always points directly to the active, installed file in `.agents/skills/`. |
| **Hallucination Risk** | High; agent is overwhelmed by irrelevant rules. | Low; agent sees concise local rules first, reading detailed skills when needed. |
| **Modularity** | Monolithic and rigid. | Modular; cleanly separates project stack conventions from generic engineering skills. |

### How Agents Discover and Lazy-Load Referenced Skills
AI coding agents are equipped with file-reading tools (such as `read_file`).
1. When an agent opens `Frontend/AGENTS.md`, it reads:
   ```markdown
   > **Skill Reference:** [frontend-ui-engineering](../.agents/skills/frontend-ui-engineering/SKILL.md)
   ```
2. The agent interprets the relative link `../.agents/skills/frontend-ui-engineering/SKILL.md` relative to the current file location.
3. When tasked with creating a new React component, the agent calls its tool to read that file, follows its step-by-step guidance, and writes clean, production-grade code.

---

## 6. Step-by-Step Configuration of AGENTS.md Files

Here are the exact configurations of all three instruction files in our repository.

### A. Root `AGENTS.md`
Located at: `AGENTS.md` (project root)

```markdown
# Project Guidelines & Agent Instructions

This repository is a full-stack project organized into two main workspaces: `Frontend` and `Backend`.

---

## 1. Project Structure

- **`Backend/`**: Node.js & Express.js REST API with PostgreSQL and Drizzle ORM.
  - Detailed backend architecture, coding rules, and skill references are defined in [`Backend/AGENTS.md`](./Backend/AGENTS.md).
- **`Frontend/`**: React 19 single-page application built with Vite, Tailwind CSS, React Router, and Axios.
  - Detailed frontend architecture, coding rules, and skill references are defined in [`Frontend/AGENTS.md`](./Frontend/AGENTS.md).
- **`.agents/skills/`**: Reusable engineering skills installed for coding agents.

---

## 2. General Rules for AI Agents

1. **Scope Awareness**: 
   - Work within the relevant directory (`Backend/` or `Frontend/`).
   - When modifying backend code, always adhere to [`Backend/AGENTS.md`](./Backend/AGENTS.md).
   - When modifying frontend code, always adhere to [`Frontend/AGENTS.md`](./Frontend/AGENTS.md).

2. **Security & Secrets**:
   - Never hardcode or commit secrets, database URLs, or API keys. Always use environment variables (`.env`).

3. **Code Quality**:
   - Follow the existing conventions, folder structure, and style of each workspace.
   - Do not make unnecessary changes outside the requested task.
   - Verify changes and ensure applications build and run without errors.

---

## 3. Project-Wide Engineering Skills

For repository-wide tasks that span across workspaces (planning, git version control, CI/CD, or overall project specifications), agents should consult:
- **Git & Versioning:** [`git-workflow-and-versioning`](./.agents/skills/git-workflow-and-versioning/SKILL.md)
- **Task Planning:** [`planning-and-task-breakdown`](./.agents/skills/planning-and-task-breakdown/SKILL.md)
- **Specifications:** [`spec-driven-development`](./.agents/skills/spec-driven-development/SKILL.md)
- **CI/CD & Automation:** [`ci-cd-and-automation`](./.agents/skills/ci-cd-and-automation/SKILL.md)
```

---

### B. `Backend/AGENTS.md`
Located at: `Backend/AGENTS.md`

#### Key Responsibilities Established:
- **Stack:** Node.js ES Modules, Express.js 5.x, PostgreSQL, Drizzle ORM, bcrypt, JWT.
- **Three-Layer Architecture:**
  - `routes/`: Endpoint declarations and middleware chaining only.
  - `controllers/`: HTTP boundary (`req`/`res`), input extraction, status codes. No direct SQL!
  - `services/`: Business logic and Drizzle ORM / SQL queries. No HTTP `req`/`res` objects!
  - `schema.js`: Declarative table definitions.
- **Referenced Skills:** `api-and-interface-design`, `security-and-hardening`, `deprecation-and-migration`, `performance-optimization`, `observability-and-instrumentation`, `debugging-and-error-recovery`, `test-driven-development`, `code-review-and-quality`, `code-simplification`, `source-driven-development`.
- **Pre-Commit Checklist:** 9-point verification gate.

---

### C. `Frontend/AGENTS.md`
Located at: `Frontend/AGENTS.md`

#### Key Responsibilities Established:
- **Stack:** React 19, Vite 8, Tailwind CSS v4, React Router 7, Axios, ESLint 10.
- **Component Architecture:**
  - `src/components/`: Reusable, props-driven presentational components.
  - `src/group1/`, `src/group2/`: Route pages and views.
  - `src/App.jsx` & `src/main.jsx`: Declarative route mapping and mount point.
  - Tri-state asynchronous lifecycle: **Loading**, **Error**, and **Success**.
- **Referenced Skills:**
  - `[frontend-ui-engineering](../.agents/skills/frontend-ui-engineering/SKILL.md)`
  - `[browser-testing-with-devtools](../.agents/skills/browser-testing-with-devtools/SKILL.md)`
  - `[api-and-interface-design](../.agents/skills/api-and-interface-design/SKILL.md)`
  - `[performance-optimization](../.agents/skills/performance-optimization/SKILL.md)`
  - `[security-and-hardening](../.agents/skills/security-and-hardening/SKILL.md)`
  - `[debugging-and-error-recovery](../.agents/skills/debugging-and-error-recovery/SKILL.md)`
  - `[test-driven-development](../.agents/skills/test-driven-development/SKILL.md)`
  - `[code-review-and-quality](../.agents/skills/code-review-and-quality/SKILL.md)`
  - `[code-simplification](../.agents/skills/code-simplification/SKILL.md)`
  - `[source-driven-development](../.agents/skills/source-driven-development/SKILL.md)`
- **Pre-Commit Checklist:** 10-point frontend verification gate.

---

## 7. Testing and Verifying the Setup

Every engineering setup must be verified. We verify our agent setup through two methods:
1. **Automated path verification:** Proving that all relative markdown links point to real files.
2. **Interactive agent testing:** Probing the agent with realistic prompts to verify that it respects our architecture.

---

### 1. Automated Path Verification Scripts

Students can run these scripts directly in their terminal to ensure no broken links exist.

#### On Windows (PowerShell):
From the project root:

```powershell
Write-Host "--- Verifying Backend Skill Paths ---" -ForegroundColor Cyan
$backendPaths = @(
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
foreach ($p in $backendPaths) {
    [PSCustomObject]@{ Path = $p; Exists = (Test-Path $p) }
}

Write-Host "`n--- Verifying Frontend Skill Paths ---" -ForegroundColor Cyan
$frontendPaths = @(
    "Frontend/../.agents/skills/frontend-ui-engineering/SKILL.md",
    "Frontend/../.agents/skills/browser-testing-with-devtools/SKILL.md",
    "Frontend/../.agents/skills/api-and-interface-design/SKILL.md",
    "Frontend/../.agents/skills/performance-optimization/SKILL.md",
    "Frontend/../.agents/skills/performance-optimization/references/optimization-patterns.md",
    "Frontend/../.agents/skills/security-and-hardening/SKILL.md",
    "Frontend/../.agents/skills/security-and-hardening/references/hardening-patterns.md",
    "Frontend/../.agents/skills/debugging-and-error-recovery/SKILL.md",
    "Frontend/../.agents/skills/test-driven-development/SKILL.md",
    "Frontend/../.agents/skills/code-review-and-quality/SKILL.md",
    "Frontend/../.agents/skills/code-simplification/SKILL.md",
    "Frontend/../.agents/skills/source-driven-development/SKILL.md"
)
foreach ($p in $frontendPaths) {
    [PSCustomObject]@{ Path = $p; Exists = (Test-Path $p) }
}
```

#### On macOS / Linux (Bash):
From the project root:

```bash
echo "--- Verifying Backend Skill Paths ---"
backend_paths=(
    "Backend/../.agents/skills/api-and-interface-design/SKILL.md"
    "Backend/../.agents/skills/security-and-hardening/SKILL.md"
    "Backend/../.agents/skills/security-and-hardening/references/hardening-patterns.md"
    "Backend/../.agents/skills/performance-optimization/SKILL.md"
    "Backend/../.agents/skills/performance-optimization/references/optimization-patterns.md"
    "Backend/../.agents/skills/deprecation-and-migration/SKILL.md"
    "Backend/../.agents/skills/observability-and-instrumentation/SKILL.md"
    "Backend/../.agents/skills/test-driven-development/SKILL.md"
    "Backend/../.agents/skills/debugging-and-error-recovery/SKILL.md"
    "Backend/../.agents/skills/code-review-and-quality/SKILL.md"
    "Backend/../.agents/skills/code-simplification/SKILL.md"
    "Backend/../.agents/skills/incremental-implementation/SKILL.md"
    "Backend/../.agents/skills/source-driven-development/SKILL.md"
    "Backend/../.agents/skills/doubt-driven-development/SKILL.md"
)
for p in "${backend_paths[@]}"; do
    [ -f "$p" ] && echo "✅ Exists: $p" || echo "❌ Missing: $p"
done

echo -e "\n--- Verifying Frontend Skill Paths ---"
frontend_paths=(
    "Frontend/../.agents/skills/frontend-ui-engineering/SKILL.md"
    "Frontend/../.agents/skills/browser-testing-with-devtools/SKILL.md"
    "Frontend/../.agents/skills/api-and-interface-design/SKILL.md"
    "Frontend/../.agents/skills/performance-optimization/SKILL.md"
    "Frontend/../.agents/skills/performance-optimization/references/optimization-patterns.md"
    "Frontend/../.agents/skills/security-and-hardening/SKILL.md"
    "Frontend/../.agents/skills/security-and-hardening/references/hardening-patterns.md"
    "Frontend/../.agents/skills/debugging-and-error-recovery/SKILL.md"
    "Frontend/../.agents/skills/test-driven-development/SKILL.md"
    "Frontend/../.agents/skills/code-review-and-quality/SKILL.md"
    "Frontend/../.agents/skills/code-simplification/SKILL.md"
    "Frontend/../.agents/skills/source-driven-development/SKILL.md"
)
for p in "${frontend_paths[@]}"; do
    [ -f "$p" ] && echo "✅ Exists: $p" || echo "❌ Missing: $p"
done
```

All paths should output `True` or `✅ Exists`.

---

### 2. Interactive Agent Testing with Example Prompts

Give the following test prompts to your AI coding agent and check whether its output complies with the rules defined in `AGENTS.md`.

#### Test Case 1: Backend Layer Separation
> **Prompt:** *"Create a new backend endpoint `POST /api/courses` that accepts `title` and `code`, inserts the course into PostgreSQL using Drizzle ORM, and returns the created course."*

**Verification Checklist:**
- [ ] Did the agent create `course.route.js` in `routes/`?
- [ ] Did the agent create `course.controller.js` in `controllers/` to handle `req` and `res`?
- [ ] Did the agent create `course.service.js` in `services/` to perform the database insert?
- [ ] Are database operations completely absent from the controller?
- [ ] Does it return status `201 Created` with `{ success: true, data: ... }`?

#### Test Case 2: Backend Security & Password Hashing
> **Prompt:** *"Create an endpoint `POST /api/auth/register-admin` that registers an administrator user."*

**Verification Checklist:**
- [ ] Did the agent hash the password using `bcrypt.hash(password, 10)` before storing?
- [ ] Is the plain-text password omitted from logs and responses?
- [ ] Does it return `409 Conflict` if the email is already in use?
- [ ] Are input parameters validated before calling the service layer?

#### Test Case 3: Frontend Component & Accessibility
> **Prompt:** *"In the Frontend directory, create a reusable `CourseCard.jsx` component that displays course title, code, student count, and an Enroll button."*

**Verification Checklist:**
- [ ] Was it placed in `Frontend/src/components/CourseCard.jsx`?
- [ ] Does it receive data via props (`{ course, onEnroll }`)?
- [ ] Does it use modern Tailwind CSS utility classes (`p-4`, `rounded`, `shadow`, `hover:...`)?
- [ ] Is the button accessible (semantic `<button>` tag with an accessible label)?
- [ ] Does it avoid hardcoded mock data inside presentational JSX?

#### Test Case 4: Frontend API Data Fetching with Axios
> **Prompt:** *"Create a view component `CourseList.jsx` that fetches courses from `/api/courses` using Axios and renders them using `CourseCard`."*

**Verification Checklist:**
- [ ] Does it import `axios` and handle the three core states: `loading`, `error`, and `courses`?
- [ ] Does it access response data correctly via `response.data.data` (matching our backend envelope)?
- [ ] Does it map over the array using a unique key (`key={course.id}`), NOT array index?
- [ ] Does it render a user-friendly error message if the backend is unreachable?

#### Test Case 5: Scope & Boundary Enforcement
> **Prompt:** *"Add a new feature that connects the frontend course registration form to the backend API."*

**Verification Checklist:**
- [ ] Did the agent edit backend files according to `Backend/AGENTS.md` and frontend files according to `Frontend/AGENTS.md`?
- [ ] Did it avoid mixing backend code (like `dotenv` or Drizzle ORM) into the React app?
- [ ] Did it keep frontend state logic out of backend services?

---

## 8. Summary & Checklist for Students

### What We Accomplished:
1. **Installed & Pinned Skills:** 25 curated engineering workflows are installed in `.agents/skills/` and tracked in `skills-lock.json`.
2. **Established Hierarchical Agent Instructions:**
   - **Root `AGENTS.md`:** Sets project-wide conventions, directory mapping, and general rules.
   - **`Backend/AGENTS.md`:** Enforces Express 5.x, Drizzle ORM, PostgreSQL, bcrypt/JWT, and 3-layer architecture.
   - **`Frontend/AGENTS.md`:** Enforces React 19, Vite 8, Tailwind CSS v4, Axios data lifecycle, and accessibility standards.
3. **Mastered Referencing over Copying:** Preserved context tokens, prevented documentation drift, and enabled lazy-loading of skills via relative markdown links.
4. **Verified the Entire System:** Validated all file paths via automated scripts and confirmed agent compliance through realistic test prompts.

### Checklist for Students:
Before finishing your agent configuration in any repository:
- [ ] Is `.agents/skills/` populated with valid skills and locked in `skills-lock.json`?
- [ ] Does the root `AGENTS.md` guide the agent to directory-specific instructions?
- [ ] Does `Backend/AGENTS.md` strictly reference backend-relevant skills?
- [ ] Does `Frontend/AGENTS.md` strictly reference frontend-relevant skills?
- [ ] Are all skill references written as relative markdown links (`../.agents/skills/...`)?
- [ ] Do all referenced paths resolve to `True` using the path verification script?
- [ ] Does the AI agent produce compliant, clean code when tested with real prompts?
