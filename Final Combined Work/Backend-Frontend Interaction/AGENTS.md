# Project Guidelines & Agent Instructions

This repository is a full-stack project organized into two main workspaces: `Frontend` and `Backend`.

---

## 1. Project Structure

- **`Backend/`**: Node.js & Express.js REST API with PostgreSQL and Drizzle ORM.
  - Detailed backend architecture, coding rules, and skill references are defined in [`Backend/AGENTS.md`](./Backend/AGENTS.md).
- **`Frontend/`**: React 19 single-page application built with Vite, Tailwind CSS, React Router, and Axios.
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
