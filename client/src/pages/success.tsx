import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { CheckCircle2, Copy, ShoppingBag } from "lucide-react";
import { ContactButtons } from "@/components/contact-buttons";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";

export default function Success() {
  const { toast } = useToast();
  // Using location state to get last order details would be ideal, 
  // but for this mock we'll use local state to simulate "just placed" order
  // In a real app, you'd fetch order details by ID
  const [orderId, setOrderId] = useState("");
  const [mockItems, setMockItems] = useState<any[]>([]);
  const [mockTotal, setMockTotal] = useState(0);

  useEffect(() => {
    const randomId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    
    // Simulate retrieving the last order
    const stored = localStorage.getItem('kasemi_last_order');
    if (stored) {
       try {
         const data = JSON.parse(stored);
         setMockItems(data.items || []);
         setMockTotal(data.total || 0);
       } catch (e) {}
    }
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(orderId);
    toast({
      title: "Copied!",
      description: "Order ID copied to clipboard",
    });
  };

  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center py-12">
        <div className="max-w-3xl w-full px-4 animate-in zoom-in-95 duration-500">
          
          <div className="text-center mb-10">
            <div className="h-20 w-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-foreground">Đặt hàng thành công!</h1>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Cảm ơn bạn đã mua sắm tại Kasemi. Đơn hàng của bạn đã được tiếp nhận và đang xử lý.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Order Info */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-center">
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium mb-3 text-center">Mã đơn hàng của bạn</p>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="font-heading text-3xl font-bold text-primary tracking-tight">{orderId}</span>
                <Button variant="ghost" size="icon" onClick={copyToClipboard} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center mb-6">Vui lòng lưu lại mã đơn hàng để tra cứu khi cần thiết.</p>
              
              <div className="bg-secondary/30 rounded-xl p-4 text-center mt-auto">
                <p className="font-medium text-sm mb-3 text-foreground">Cần hỗ trợ đơn hàng ngay?</p>
                <div className="flex justify-center">
                  <ContactButtons showLabels={false} className="w-full" />
                </div>
              </div>
            </div>

            {/* Order Summary (Mock) */}
            <div className="bg-secondary/10 border border-border/50 rounded-2xl p-6">
              <h3 className="font-heading text-lg font-bold mb-4 flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" /> Tóm tắt đơn hàng
              </h3>
              
              {mockItems.length > 0 ? (
                <div className="space-y-3 mb-4 max-h-[200px] overflow-y-auto pr-2">
                  {mockItems.map((item: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-start text-sm">
                      <div className="flex-1">
                        <span className="font-medium">{item.name}</span>
                        <div className="text-xs text-muted-foreground">x{item.quantity}</div>
                      </div>
                      <div className="font-medium">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-muted-foreground italic mb-4">Chi tiết đơn hàng đang được cập nhật...</div>
              )}
              
              <div className="border-t border-border pt-3 mt-auto">
                <div className="flex justify-between font-bold text-lg">
                  <span>Tổng cộng</span>
                  <span className="text-primary">
                    {mockTotal > 0 
                      ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(mockTotal)
                      : "..."}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/">
               <Button variant="outline" size="lg" className="rounded-full w-full sm:w-auto h-12">Trở về trang chủ</Button>
             </Link>
             <Link href="/shop">
               <Button size="lg" className="rounded-full w-full sm:w-auto h-12">Tiếp tục mua sắm</Button>
             </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
