import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sql, eq } from "drizzle-orm";
import { products, contactSettings } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", async (_req, res) => {
    if (!db) {
      return res.status(503).json({ status: "error", message: "Database not configured (missing DB_URL)" });
    }
    try {
      // Check database connection
      await db.execute(sql`SELECT 1`);
      res.json({ status: "ok", database: "connected" });
    } catch (error) {
      console.error("Health check failed:", error);
      res.status(500).json({ status: "error", message: "Database connection failed" });
    }
  });

  // Product APIs
  app.get("/api/products", async (_req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const activeProducts = await db.select().from(products).where(eq(products.isActive, true));
      res.json(activeProducts);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }
      
      const product = await db.select().from(products).where(eq(products.id, id));
      
      if (!product.length) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      res.json(product[0]);
    } catch (error) {
      console.error(`Failed to fetch product ${req.params.id}:`, error);
      res.status(500).json({ message: "Failed to fetch product details" });
    }
  });

  // Contact Settings API
  app.get("/api/contact-settings", async (_req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const settings = await db.select().from(contactSettings).limit(1);
      res.json(settings[0] || {});
    } catch (error) {
      console.error("Failed to fetch contact settings:", error);
      res.status(500).json({ message: "Failed to fetch contact settings" });
    }
  });

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  return httpServer;
}
