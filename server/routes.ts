import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Simple API endpoint to handle contact form submissions
  app.post("/api/contact", async (req, res) => {
    try {
      const data = contactFormSchema.parse(req.body);
      await storage.submitContact(data);
      res.json({ success: true, message: "Message received" });
    } catch (e) {
      res.status(400).json({ error: "Invalid form data" });
    }
  });

  return httpServer;
}
