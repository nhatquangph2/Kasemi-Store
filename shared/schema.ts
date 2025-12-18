import { pgTable, text, serial, integer, boolean, timestamp, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  price: numeric("price").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  stock: integer("stock").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  publicOrderCode: text("public_order_code").notNull().unique(), // e.g., KSM-2025-0001
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  address: text("address").notNull(),
  customerNote: text("customer_note"),
  paymentMethod: text("payment_method").notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, shipping, completed, cancelled
  adminNote: text("admin_note"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id),
  productId: integer("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull(),
  unitPrice: numeric("unit_price").notNull(),
});

export const storeSettings = pgTable("store_settings", {
  id: serial("id").primaryKey(),
  // Store Info
  storeName: text("store_name").default("Kasemi Store"),

  // Theme Engine Fields
  bannerUrl: text("banner_url"),
  bannerTitle: text("banner_title"),
  bannerDescription: text("banner_description"),
  announcementText: text("announcement_text"),
  announcementActive: boolean("announcement_active").default(true),

  // Contact Info
  zaloLink: text("zalo_link"),
  zaloPhone: text("zalo_phone"),
  telegramLink: text("telegram_link"),

  // Bank Info
  bankBin: text("bank_bin"),
  bankAccount: text("bank_account"),
  bankName: text("bank_name"),

  updatedAt: timestamp("updated_at").defaultNow(),
});

// Zod schemas
export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true, updatedAt: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, createdAt: true, updatedAt: true });
export const insertStoreSettingsSchema = createInsertSchema(storeSettings).omit({ id: true, updatedAt: true });

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type OrderItem = typeof orderItems.$inferSelect;
export type StoreSettings = typeof storeSettings.$inferSelect;
export type InsertStoreSettings = z.infer<typeof insertStoreSettingsSchema>;
