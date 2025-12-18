import { useState } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { ProductsManager } from "@/components/admin/products-manager";
import { OrdersManager } from "@/components/admin/orders-manager";
import { SettingsManager } from "@/components/admin/settings-manager";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings'>('products');

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'products' && <ProductsManager />}
      {activeTab === 'orders' && <OrdersManager />}
      {activeTab === 'settings' && <SettingsManager />}
    </AdminLayout>
  );
}
