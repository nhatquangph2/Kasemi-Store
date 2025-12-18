import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { ProductsManager } from "@/components/admin/products-manager";
import { OrdersManager } from "@/components/admin/orders-manager";
import { SettingsManager } from "@/components/admin/settings-manager";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

// Mock env passcode for this prototype
// In a real app, this would be validated on the server or come from import.meta.env
const ADMIN_PASSCODE = "admin"; 

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings'>('products');

  // Check if already authenticated in this session
  useEffect(() => {
    const sessionAuth = sessionStorage.getItem("kasemi_admin_auth");
    if (sessionAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      setIsAuthenticated(true);
      sessionStorage.setItem("kasemi_admin_auth", "true");
      setError("");
    } else {
      setError("Mật khẩu không đúng");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border shadow-lg animate-in zoom-in-95 duration-500">
          <CardHeader className="text-center space-y-4 pb-2">
            <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl font-heading font-bold">Kasemi Admin</CardTitle>
              <CardDescription>Vui lòng nhập passcode để tiếp tục</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Input 
                  type="password" 
                  placeholder="Nhập passcode..." 
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setError("");
                  }}
                  className="text-center text-lg h-12"
                  autoFocus
                />
                {error && <p className="text-destructive text-sm text-center font-medium">{error}</p>}
              </div>
              <Button type="submit" className="w-full h-11 text-base rounded-full" size="lg">
                Tiếp tục
              </Button>
            </form>
            <div className="mt-6 text-center text-xs text-muted-foreground">
              <p>Passcode mặc định: <strong>admin</strong></p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'products' && <ProductsManager />}
      {activeTab === 'orders' && <OrdersManager />}
      {activeTab === 'settings' && <SettingsManager />}
    </AdminLayout>
  );
}
