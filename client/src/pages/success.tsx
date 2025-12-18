import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy, Home, ShoppingBag } from "lucide-react";
import { useContactSettings } from "@/lib/api";

export default function Success() {
  const [order, setOrder] = useState<any>(null);
  const { data: settings } = useContactSettings(); // Lấy thông tin NH từ Admin

  useEffect(() => {
    const savedOrder = localStorage.getItem('kasemi_last_order');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Không tìm thấy đơn hàng</h1>
        <Link href="/"><Button>Về trang chủ</Button></Link>
      </div>
    );
  }

  // Tạo link VietQR động
  const bankBin = settings?.bankBin || "";
  const bankAccount = settings?.bankAccount || "";
  const bankName = settings?.bankName || "";

  // Chỉ hiện QR nếu Admin đã cấu hình số tài khoản
  const showQr = bankBin && bankAccount;
  const qrUrl = `https://img.vietqr.io/image/${bankBin}-${bankAccount}-compact2.jpg?amount=${order.total}&addInfo=${order.publicOrderCode}&accountName=${encodeURIComponent(bankName)}`;

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl animate-in fade-in duration-500">
      <div className="text-center mb-10">
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-heading font-bold text-primary mb-2">Đặt hàng thành công!</h1>
        <p className="text-muted-foreground">Mã đơn hàng: <span className="font-bold text-foreground px-2 py-1 bg-secondary rounded-md">{order.publicOrderCode}</span></p>
      </div>

      <div className="bg-card border rounded-3xl p-6 shadow-sm overflow-hidden">
        {order.paymentMethod === "Bank Transfer" ? (
          <div className="space-y-8">
            {showQr ? (
              <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 text-center">
                <h3 className="font-bold text-blue-900 text-lg mb-1">Thanh toán ngay bằng QR</h3>
                <p className="text-sm text-blue-600 mb-6">Mở App Ngân hàng hoặc Momo để quét</p>

                <div className="mx-auto w-64 bg-white p-3 rounded-xl shadow-sm border mb-4">
                   <img src={qrUrl} alt="VietQR Payment" className="w-full h-auto object-contain rounded-lg" />
                </div>
                <p className="text-xs text-blue-400 font-medium">Hệ thống sẽ xử lý đơn hàng sau khi nhận thanh toán</p>
              </div>
            ) : (
              <div className="text-center p-4 bg-yellow-50 text-yellow-800 rounded-xl">
                Vui lòng liên hệ Admin để nhận thông tin chuyển khoản.
              </div>
            )}

            <div className="space-y-4 pt-4 border-t border-dashed">
              <p className="font-medium text-center">Chi tiết chuyển khoản thủ công</p>
              <div className="bg-secondary/30 rounded-xl p-4 text-sm space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ngân hàng</span>
                  <span className="font-medium">{bankBin}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Số tài khoản</span>
                  <div className="flex items-center gap-2 font-medium">
                    {bankAccount}
                    <Copy className="w-3.5 h-3.5 cursor-pointer hover:text-primary transition-colors" onClick={() => {
                      navigator.clipboard.writeText(bankAccount);
                      // Có thể thêm toast thông báo đã copy
                    }}/>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Chủ tài khoản</span>
                  <span className="font-medium">{bankName}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-dashed border-secondary-foreground/20">
                  <span className="text-muted-foreground">Nội dung CK</span>
                  <div className="flex items-center gap-2 font-bold text-primary">
                    {order.publicOrderCode}
                    <Copy className="w-3.5 h-3.5 cursor-pointer hover:text-primary transition-colors" onClick={() => navigator.clipboard.writeText(order.publicOrderCode)}/>
                  </div>
                </div>
                 <div className="flex justify-between text-lg font-bold pt-1">
                  <span>Số tiền</span>
                  <span className="text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4 py-8">
            <p className="text-lg text-muted-foreground">Cảm ơn bạn đã ủng hộ Kasemi Store.</p>
            <p className="font-medium">Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng (COD).</p>
          </div>
        )}
      </div>

      <div className="mt-8 flex gap-4 justify-center">
        <Link href="/">
          <Button variant="outline" className="rounded-full pl-4 pr-6 gap-2">
            <Home className="w-4 h-4" /> Về trang chủ
          </Button>
        </Link>
        <Link href="/shop">
          <Button className="rounded-full pl-4 pr-6 gap-2">
            <ShoppingBag className="w-4 h-4" /> Mua thêm
          </Button>
        </Link>
      </div>
    </div>
  );
}
