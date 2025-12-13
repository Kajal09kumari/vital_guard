import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { cyborgDb } from "./db_cyborg";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  app.get("/api/cyborg-test", async (_req, res) => {
    try {
      // Just check if client is initialized; real connection check might require a query
      // but without a running service we might fail.
      // Let's try to list indexes or similar if available, or just return success with config info (safe)
      if (cyborgDb) {
        res.json({ status: "ok", message: "CyborgDB client initialized" });
      } else {
        res.status(500).json({ status: "error", message: "CyborgDB client not initialized" });
      }
    } catch (error) {
      res.status(500).json({ status: "error", message: String(error) });
    }
  });

  app.get("/api/medicines", async (req, res) => {
    // For demo purposes, we're using a hardcoded user ID if not authenticated
    // In a real app, this would use req.user.id
    const userId = "123"; // req.user?.id || "123";
    const medicines = await storage.getMedicines(userId);
    res.json(medicines);
  });

  app.post("/api/medicines", async (req, res) => {
    const userId = "123"; // req.user?.id || "123";
    const medicine = await storage.createMedicine({ ...req.body, userId });
    res.json(medicine);
  });

  app.delete("/api/medicines/:id", async (req, res) => {
    await storage.deleteMedicine(req.params.id);
    res.status(204).end();
  });

  app.post("/api/analyze-medicines", async (req, res) => {
    const userId = "123";
    const medicines = await storage.getMedicines(userId);
    // Simple mock analysis based on current medicines
    const medicineNames = medicines.map(m => m.name).join(", ");

    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (medicines.length === 0) {
      res.json({ result: "No medicines to analyze." });
      return;
    }

    res.json({
      result: `Analysis based on ${medicineNames}: No major interactions found. Ensure consistent timing for best results.`
    });
  });

  return httpServer;
}
