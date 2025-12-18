import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Settings, 
  LogOut,
  Menu,
  X,
  MessageCircle
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: 'products' | 'orders' | 'settings';
  onTabChange: (tab: 'products' | 'orders' | 'settings') => void;
}

export function AdminLayout({ children, activeTab, onTabChange }: AdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [, setLocation] = useLocation();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-border/50">
        <Link href="/">
          <a className="font-heading text-2xl font-bold tracking-tight text-primary flex items-center gap-2">
            Kasemi<span className="text-foreground text-sm font-sans font-normal bg-secondary/50 px-2 py-1 rounded-full">Admin</span>
          </a>
        </Link>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <Button
          variant={activeTab === 'products' ? "secondary" : "ghost"}
          className="w-full justify-start text-base font-medium h-12"
          onClick={() => {
            onTabChange('products');
            setIsSidebarOpen(false);
          }}
        >
          <Package className="mr-3 h-5 w-5" />
          Products
        </Button>
        <Button
          variant={activeTab === 'orders' ? "secondary" : "ghost"}
          className="w-full justify-start text-base font-medium h-12"
          onClick={() => {
            onTabChange('orders');
            setIsSidebarOpen(false);
          }}
        >
          <ShoppingCart className="mr-3 h-5 w-5" />
          Orders
        </Button>
        <Button
          variant={activeTab === 'settings' ? "secondary" : "ghost"}
          className="w-full justify-start text-base font-medium h-12"
          onClick={() => {
            onTabChange('settings');
            setIsSidebarOpen(false);
          }}
        >
          <MessageCircle className="mr-3 h-5 w-5" />
          Contact Settings
        </Button>
      </nav>

      <div className="p-4 border-t border-border/50">
        <Button 
          variant="outline" 
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => setLocation("/")}
        >
          <LogOut className="mr-3 h-4 w-4" />
          Back to Store
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden absolute top-4 left-4 z-50">
        <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-4 md:p-8 pt-16 md:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
