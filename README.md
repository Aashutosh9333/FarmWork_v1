<!--
WHY THIS FILE EXISTS: Project entry point so any developer/interviewer understands FarmWork in 2 minutes.
WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Overview, stack (React+Tailwind JSX, Node+Express, PostgreSQL), folder map, how to run client/server, build order, learning-scaffold note. Full text below.
WHAT DOES NOT GO HERE: Secrets, long HLD/LLD content (docs/), code.
CONNECTED TO: docs/, client/, server/
BUILD PHASE / TODO ORDER: Phase 0 - read first
-->

# FarmWork

FarmWork connects Farmers, Tractor Owners and Krishi Seva Kendra Owners, with Admin moderation.
Shared modules: FarmMarket, FarmTech, ChatX. Ledger (khatabook) is the trust layer.

## Stack (locked)
- Frontend: React + Tailwind CSS, JavaScript/JSX only (no TypeScript)
- Backend: Node.js + Express.js, modular monolith
- Database: PostgreSQL
- Auth: mobile + password, bcrypt hashing, JWT, role-based access. Admin is founder-only, no public registration.

## Structure
- `client/` React app: pages per role, features (farmmarket/farmtech/chatx), reusable components, services for API calls.
- `server/` Express API: one folder per module under `src/modules/`, each with routes/controller/service/repository/validation.
- `docs/` HLD/LLD reference documents go here.

Every file in this scaffold starts with a comment header: WHY it exists, WHAT logic goes inside,
WHAT does NOT go there, what it CONNECTS TO, and its BUILD PHASE. Read the header before writing code.
Files are learning scaffolds with TODO stubs, except minimal starter code (client App, server health route).

## How to run (after installing dependencies)
Client:
```bash
cd client
npm install
npm run dev
```
Server:
```bash
cd server
npm install
cp .env.example .env   # fill your own local values, never commit .env
npm run dev
# health check: GET http://localhost:5000/api/health
```

## Build order
Auth -> Equipment -> Bookings -> Ledger -> Land -> FarmTech -> FarmMarket -> Messages -> ChatX -> Admin -> Deploy.
Learn React side-by-side: each React topic becomes a real FarmWork screen/component.

## Rules
- Money is always integer paise in database/API.
- Business rules live in backend service files; SQL only in repository files; React never talks to DB directly.
- No secrets in code or git. `.env` stays local; only `.env.example` (names only) is committed.
