import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sql, eq, desc, ne, and, like, ilike, or, gte, lte } from "drizzle-orm";
import { products, contactSettings, orders, orderItems, insertOrderSchema, insertProductSchema, insertContactSettingsSchema } from "@shared/schema";
import { z } from "zod";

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

  app.get("/api/products/:id/suggestions", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }
      
      const currentProduct = await db.select().from(products).where(eq(products.id, id));
      if (!currentProduct.length) {
        return res.status(404).json({ message: "Product not found" });
      }

      // Get 4 random products from the same category or just random active products excluding current
      const suggestions = await db.select()
        .from(products)
        .where(
          and(
            eq(products.isActive, true),
            ne(products.id, id)
          )
        )
        .limit(4);
      
      res.json(suggestions);
    } catch (error) {
      console.error(`Failed to fetch suggestions for ${req.params.id}:`, error);
      res.status(500).json({ message: "Failed to fetch suggestions" });
    }
  });

  // Order APIs
  app.post("/api/orders", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const { items, ...orderData } = req.body;
      const parsedOrder = insertOrderSchema.parse(orderData);
      
      // Generate public order code if not provided
      if (!parsedOrder.publicOrderCode) {
        const date = new Date();
        const year = date.getFullYear();
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        parsedOrder.publicOrderCode = `KSM-${year}-${random}`;
      }

      // Start transaction (mocked by sequential operations for simple pg setup without transaction object if needed, 
      // but drizzle supports it. Using simple approach for now)
      
      const newOrder = await db.insert(orders).values(parsedOrder).returning();
      const orderId = newOrder[0].id;

      if (items && Array.isArray(items)) {
        const orderItemsData = items.map((item: any) => ({
          orderId,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        }));
        
        if (orderItemsData.length > 0) {
          await db.insert(orderItems).values(orderItemsData);
        }
      }

      res.status(201).json(newOrder[0]);
    } catch (error) {
      console.error("Failed to create order:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid order data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create order" });
      }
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

  // Admin APIs
  app.get("/api/admin/products", async (_req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const allProducts = await db.select().from(products).orderBy(desc(products.createdAt));
      res.json(allProducts);
    } catch (error) {
      console.error("Admin: Failed to fetch products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.post("/api/admin/products", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const parsedProduct = insertProductSchema.parse(req.body);
      const newProduct = await db.insert(products).values(parsedProduct).returning();
      res.status(201).json(newProduct[0]);
    } catch (error) {
      console.error("Admin: Failed to create product:", error);
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  app.put("/api/admin/products/:id", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

      const parsedProduct = insertProductSchema.partial().parse(req.body);
      const updatedProduct = await db.update(products)
        .set({ ...parsedProduct, updatedAt: new Date() })
        .where(eq(products.id, id))
        .returning();
      
      if (!updatedProduct.length) return res.status(404).json({ message: "Product not found" });
      res.json(updatedProduct[0]);
    } catch (error) {
      console.error("Admin: Failed to update product:", error);
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  app.delete("/api/admin/products/:id", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

      // Soft delete by setting isActive to false, or hard delete? 
      // User said "delete/deactivate", implying soft delete might be safer, but let's do soft delete for safety or simple delete.
      // Let's implement soft delete (deactivate) as primary "delete" action for safety in e-commerce
      const deactivatedProduct = await db.update(products)
        .set({ isActive: false, updatedAt: new Date() })
        .where(eq(products.id, id))
        .returning();
      
      if (!deactivatedProduct.length) return res.status(404).json({ message: "Product not found" });
      res.json({ message: "Product deactivated", product: deactivatedProduct[0] });
    } catch (error) {
      console.error("Admin: Failed to deactivate product:", error);
      res.status(500).json({ message: "Failed to deactivate product" });
    }
  });

  app.get("/api/admin/orders", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const { status, search, fromDate, toDate } = req.query;
      // Build conditions
      const conditions = [];
      if (status && typeof status === 'string' && status !== 'all') {
        conditions.push(eq(orders.status, status));
      }

      if (fromDate && typeof fromDate === 'string') {
        conditions.push(gte(orders.createdAt, new Date(fromDate)));
      }

      if (toDate && typeof toDate === 'string') {
        conditions.push(lte(orders.createdAt, new Date(toDate)));
      }

      if (search && typeof search === 'string') {
        conditions.push(
          or(
            ilike(orders.publicOrderCode, `%${search}%`),
            ilike(orders.customerName, `%${search}%`)
          )
        );
      }
      
      const allOrders = await db.select()
        .from(orders)
        .where(and(...conditions))
        .orderBy(desc(orders.createdAt));
      
      // Capture db for closure usage
      const database = db;
      
      const ordersWithItems = await Promise.all(allOrders.map(async (order) => {
        const items = await database.select().from(orderItems).where(eq(orderItems.orderId, order.id));
        // Join with product details
        const itemsWithDetails = await Promise.all(items.map(async (item) => {
          const product = await database.select().from(products).where(eq(products.id, item.productId));
          return { ...item, product: product[0] };
        }));
        return { ...order, items: itemsWithDetails };
      }));

      res.json(ordersWithItems);
    } catch (error) {
      console.error("Admin: Failed to fetch orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.patch("/api/admin/orders/:id", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

      const { status, adminNote } = req.body;
      const updateData: any = { updatedAt: new Date() };
      if (status) updateData.status = status;
      if (adminNote !== undefined) updateData.adminNote = adminNote;

      const updatedOrder = await db.update(orders)
        .set(updateData)
        .where(eq(orders.id, id))
        .returning();

      if (!updatedOrder.length) return res.status(404).json({ message: "Order not found" });
      res.json(updatedOrder[0]);
    } catch (error) {
      console.error("Admin: Failed to update order:", error);
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  app.put("/api/admin/contact-settings", async (req, res) => {
    if (!db) {
      return res.status(503).json({ message: "Database not configured" });
    }
    try {
      const parsedSettings = insertContactSettingsSchema.parse(req.body);
      
      // Check if settings exist
      const existing = await db.select().from(contactSettings).limit(1);
      
      let result;
      if (existing.length === 0) {
        result = await db.insert(contactSettings).values(parsedSettings).returning();
      } else {
        result = await db.update(contactSettings)
          .set({ ...parsedSettings, updatedAt: new Date() })
          .where(eq(contactSettings.id, existing[0].id))
          .returning();
      }
      
      res.json(result[0]);
    } catch (error) {
      console.error("Admin: Failed to update settings:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  return httpServer;
}
