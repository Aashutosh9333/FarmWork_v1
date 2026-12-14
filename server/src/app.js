/*
 * WHY THIS FILE EXISTS: Express application setup: middleware, routes, health, errors.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: CORS with client origin, JSON body limit, routes/index mount, GET /api/health, 404 handler, errorHandler last.
 * WHAT DOES NOT GO HERE: Listening on port (server.js), module business logic, secrets.
 * CONNECTED TO: server.js, routes/index, middleware
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import routes from './routes/index.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json({ limit: '2mb' }));
app.get('/api/health', (req, res) => res.json({ success: true, data: { status: 'ok', service: 'farmwork-api' } }));
app.use('/api', routes);
app.use((req, res) => res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Route not found' } }));
app.use(errorHandler);
export default app;
