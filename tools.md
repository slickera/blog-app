# tools.md — imports & patterns reference

Quick reference for every import/tool introduced so far, and what it's for.

## Server

| Import | From | Used in | Purpose |
|--------|------|---------|---------|
| `express` | `express` | `app.js`, `*.routes.js` | Web framework; `express.Router()` builds mountable route files |
| `cors` | `cors` | `app.js` | Allows the Vite frontend (different origin) to make credentialed requests |
| `cookieParser` | `cookie-parser` | `app.js` | Parses the `Cookie` header into `req.cookies` |
| `'dotenv/config'` | `dotenv` | `server.js` (side-effect import) | Loads `.env` into `process.env` before anything else runs |
| `bcrypt` | `bcrypt` | `auth.controller.js` | Hashes passwords (`bcrypt.hash`) and verifies them (`bcrypt.compare`) |
| `jwt` | `jsonwebtoken` | `auth.controller.js`, `auth.middleware.js` | Signs (`jwt.sign`) and verifies (`jwt.verify`) auth tokens |
| `pg` | `pg` | `db/index.js` | Node Postgres driver; provides the connection `Pool` |
| `PrismaPg` | `@prisma/adapter-pg` | `db/index.js` | Adapter that lets Prisma 7 use a `pg.Pool` instead of a raw connection string |
| `PrismaClient` | `../../generated/prisma/client.ts` | `db/index.js` | Generated query client — imported from the custom `output` path, not `@prisma/client` |

## Patterns

- **Router mounting**: each `*.routes.js` file exports a `express.Router()` as its default export; `app.js` imports it and mounts it with a prefix via `app.use('/prefix', router)`. Paths defined inside the router file are relative to that prefix.
- **Per-route middleware**: pass middleware as an extra argument before the handler — `router.get('/me', authenticateToken, getMe)` — to protect only that route instead of the whole router.
- **Auth flow**: `login` signs a JWT with `{ userId, username }` and sets it as an httpOnly cookie named `token`. `authenticateToken` middleware reads that cookie, verifies it, and attaches the decoded payload to `req.user` for downstream handlers.

## Client

_Nothing yet — populated starting Phase 6._
