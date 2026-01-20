import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Purely static serving via the Vite setup
  // No API routes needed for pure frontend deployment
  return httpServer;
}
