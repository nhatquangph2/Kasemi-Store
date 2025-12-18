import { useState } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { ProductsManager } from "@/components/admin/products-manager";
import { OrdersManager } from "@/components/admin/orders-manager";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'products' ? <ProductsManager /> : <OrdersManager />}
    </AdminLayout>
  );
}
