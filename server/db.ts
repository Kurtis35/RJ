// No real database connection needed for this frontend-only app.
// This file exists to satisfy module resolution if imported.

import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

// Export a dummy db object that won't actually connect unless configured
// ensuring the app doesn't crash on startup if DATABASE_URL is missing.
export const db = null as any; 
