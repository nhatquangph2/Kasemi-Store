import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sql, eq, desc, ne, and, like, ilike, or, gte, lte } from "drizzle-orm";
// Chú ý: import storeSettings thay vì contactSettings
import { products, storeSettings, orders, orderItems, insertOrderSchema, insertProductSchema, insertStoreSettingsSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Health check
  app.get("/api/health", async (_req, res) => {
    if (!db) return res.status(503).json({ message: "DB not connected" });
    try {
      await db.execute(sql`SELECT 1`);
      res.json({ status: "ok" });
    } catch (e) {
      res.status(500).json({ message: "Health check failed" });
    }
  });

  // --- SETTINGS API (Dùng chung cho Contact, Bank, Banner) ---
  app.get("/api/contact-settings", async (_req, res) => {
    if (!db) return res.status(503).json({ message: "DB not configured" });
    try {
      // Lấy dòng đầu tiên trong bảng storeSettings
      const settings = await db.select().from(storeSettings).limit(1);
      res.json(settings[0] || {});
    } catch (error) {
      console.error("Failed to fetch settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.put("/api/admin/contact-settings", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB not configured" });
    try {
      // Cho phép update từng phần (partial)
      const parsedSettings = insertStoreSettingsSchema.partial().parse(req.body);

      const existing = await db.select().from(storeSettings).limit(1);

      let result;
      if (existing.length === 0) {
        result = await db.insert(storeSettings).values(parsedSettings).returning();
      } else {
        result = await db.update(storeSettings)
          .set({ ...parsedSettings, updatedAt: new Date() })
          .where(eq(storeSettings.id, existing[0].id))
          .returning();
      }
      res.json(result[0]);
    } catch (error) {
      console.error("Admin: Failed to update settings:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });
  // -----------------------------------------------------------

  // Product APIs
  app.get("/api/products", async (_req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const activeProducts = await db.select().from(products).where(eq(products.isActive, true));
      res.json(activeProducts);
    } catch (e) { res.status(500).json({ message: "Fetch products failed" }); }
  });

  app.get("/api/products/:id", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
      const product = await db.select().from(products).where(eq(products.id, id));
      if (!product.length) return res.status(404).json({ message: "Product not found" });
      res.json(product[0]);
    } catch (e) { res.status(500).json({ message: "Fetch product failed" }); }
  });

  // Suggestion API
  app.get("/api/products/:id/suggestions", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

      const suggestions = await db.select().from(products)
        .where(and(eq(products.isActive, true), ne(products.id, id)))
        .limit(4);
      res.json(suggestions);
    } catch (e) { res.status(500).json({ message: "Fetch suggestions failed" }); }
  });

  // Order APIs
  app.post("/api/orders", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const { items, ...orderData } = req.body;
      const parsedOrder = insertOrderSchema.parse(orderData);

      if (!parsedOrder.publicOrderCode) {
        const date = new Date();
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        parsedOrder.publicOrderCode = `KSM-${date.getFullYear()}-${random}`;
      }

      const newOrder = await db.insert(orders).values(parsedOrder).returning();
      const orderId = newOrder[0].id;

      if (items && Array.isArray(items)) {
        const orderItemsData = items.map((item: any) => ({
          orderId,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        }));
        if (orderItemsData.length > 0) await db.insert(orderItems).values(orderItemsData);
      }
      res.status(201).json(newOrder[0]);
    } catch (error) {
      if (error instanceof z.ZodError) res.status(400).json({ message: "Invalid data", errors: error.errors });
      else res.status(500).json({ message: "Create order failed" });
    }
  });

  // Admin Product APIs
  app.get("/api/admin/products", async (_req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const allProducts = await db.select().from(products).orderBy(desc(products.createdAt));
      res.json(allProducts);
    } catch (e) { res.status(500).json({ message: "Fetch products failed" }); }
  });

  app.post("/api/admin/products", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const parsedProduct = insertProductSchema.parse(req.body);
      const newProduct = await db.insert(products).values(parsedProduct).returning();
      res.status(201).json(newProduct[0]);
    } catch (e) { res.status(500).json({ message: "Create product failed" }); }
  });

  app.put("/api/admin/products/:id", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
      const parsedProduct = insertProductSchema.partial().parse(req.body);
      const updated = await db.update(products)
        .set({ ...parsedProduct, updatedAt: new Date() })
        .where(eq(products.id, id))
        .returning();
      if (!updated.length) return res.status(404).json({ message: "Product not found" });
      res.json(updated[0]);
    } catch (e) { res.status(500).json({ message: "Update product failed" }); }
  });

  app.delete("/api/admin/products/:id", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
      const deactivated = await db.update(products)
        .set({ isActive: false, updatedAt: new Date() })
        .where(eq(products.id, id))
        .returning();
      if (!deactivated.length) return res.status(404).json({ message: "Product not found" });
      res.json({ message: "Deactivated", product: deactivated[0] });
    } catch (e) { res.status(500).json({ message: "Delete failed" }); }
  });

  // Admin Order APIs
  app.get("/api/admin/orders", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const { status, search, fromDate, toDate } = req.query;
      const conditions = [];
      if (status && status !== 'all') conditions.push(eq(orders.status, status as string));
      if (fromDate) conditions.push(gte(orders.createdAt, new Date(fromDate as string)));
      if (toDate) conditions.push(lte(orders.createdAt, new Date(toDate as string)));
      if (search) conditions.push(or(ilike(orders.publicOrderCode, `%${search}%`), ilike(orders.customerName, `%${search}%`)));

      const allOrders = await db.select().from(orders).where(and(...conditions)).orderBy(desc(orders.createdAt));
      const database = db;
      const result = await Promise.all(allOrders.map(async (order) => {
        const items = await database.select().from(orderItems).where(eq(orderItems.orderId, order.id));
        const itemsDetails = await Promise.all(items.map(async (item) => {
          const p = await database.select().from(products).where(eq(products.id, item.productId));
          return { ...item, product: p[0] };
        }));
        return { ...order, items: itemsDetails };
      }));
      res.json(result);
    } catch (e) { res.status(500).json({ message: "Fetch orders failed" }); }
  });

  app.patch("/api/admin/orders/:id", async (req, res) => {
    if (!db) return res.status(503).json({ message: "DB error" });
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
      const { status, adminNote } = req.body;
      const updateData: any = { updatedAt: new Date() };
      if (status) updateData.status = status;
      if (adminNote !== undefined) updateData.adminNote = adminNote;

      const updated = await db.update(orders).set(updateData).where(eq(orders.id, id)).returning();
      if (!updated.length) return res.status(404).json({ message: "Order not found" });
      res.json(updated[0]);
    } catch (e) { res.status(500).json({ message: "Update order failed" }); }
  });

  return httpServer;
}
