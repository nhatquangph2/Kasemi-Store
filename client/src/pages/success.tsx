import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Copy } from "lucide-react";
import { ContactButtons } from "@/components/contact-buttons";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

export default function Success() {
  const { toast } = useToast();
  // Generate a random Order ID for mockup purposes if one isn't passed via state
  // In a real app, this would come from the backend response or URL params
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const randomId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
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
        <div className="text-center p-8 max-w-lg w-full animate-in zoom-in-95 duration-500">
          <div className="h-24 w-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          
          <h1 className="font-heading text-4xl font-bold mb-4 text-foreground">Đặt hàng thành công!</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Cảm ơn bạn đã mua sắm tại Kasemi. Đơn hàng của bạn đã được tiếp nhận và đang xử lý.
          </p>
          
          {/* Order ID Box */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8 shadow-sm">
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium mb-2">Mã đơn hàng của bạn</p>
            <div className="flex items-center justify-center gap-3">
              <span className="font-heading text-3xl font-bold text-primary tracking-tight">{orderId}</span>
              <Button variant="ghost" size="icon" onClick={copyToClipboard} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Vui lòng lưu lại mã đơn hàng để tra cứu khi cần thiết.</p>
          </div>

          <div className="mb-10 p-6 bg-secondary/30 rounded-xl">
             <p className="font-medium mb-4 text-foreground">Bạn muốn kiểm tra tình trạng đơn hàng ngay?</p>
             <div className="flex justify-center">
               <ContactButtons />
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/">
               <Button variant="outline" size="lg" className="rounded-full w-full sm:w-auto">Trở về trang chủ</Button>
             </Link>
             <Link href="/shop">
               <Button size="lg" className="rounded-full w-full sm:w-auto">Tiếp tục mua sắm</Button>
             </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
