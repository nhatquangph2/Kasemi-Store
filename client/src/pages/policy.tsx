import { Layout } from "@/components/layout";
import { Truck, RefreshCw, ShieldCheck, HelpCircle } from "lucide-react";
import { ContactButtons } from "@/components/contact-buttons";

export default function Policy() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl font-bold mb-4">Chính sách giao hàng & Đổi trả</h1>
          <p className="text-muted-foreground">Thông tin chi tiết về quy trình vận chuyển và bảo hành tại Kasemi Store.</p>
        </div>

        <div className="grid gap-12">
          {/* Shipping Policy */}
          <section className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <Truck className="h-6 w-6" />
              </div>
              <h2 className="font-heading text-2xl font-bold">Chính sách Giao hàng</h2>
            </div>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong>Thời gian xử lý đơn hàng:</strong><br/>
                [Placeholder: Tất cả đơn hàng được xử lý trong vòng 1-2 ngày làm việc. Đơn hàng không được giao vào cuối tuần hoặc ngày lễ.]
              </p>
              <p>
                <strong>Phí vận chuyển:</strong><br/>
                [Placeholder: Miễn phí vận chuyển cho đơn hàng trên 500.000₫. Phí ship nội thành TP.HCM đồng giá 25.000₫, các tỉnh thành khác tính theo phí bưu điện.]
              </p>
              <p>
                <strong>Thời gian giao hàng dự kiến:</strong><br/>
                [Placeholder: 2-3 ngày đối với nội thành, 4-7 ngày đối với các tỉnh thành khác.]
              </p>
            </div>
          </section>

          {/* Return Policy */}
          <section className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <RefreshCw className="h-6 w-6" />
              </div>
              <h2 className="font-heading text-2xl font-bold">Chính sách Đổi trả</h2>
            </div>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong>Điều kiện đổi trả:</strong><br/>
                [Placeholder: Chúng tôi chấp nhận đổi trả trong vòng 7 ngày kể từ ngày nhận hàng nếu sản phẩm bị lỗi sản xuất hoặc hư hỏng trong quá trình vận chuyển.]
              </p>
              <p>
                <strong>Quy trình:</strong><br/>
                [Placeholder: Vui lòng liên hệ với chúng tôi qua Zalo hoặc Email, cung cấp mã đơn hàng và hình ảnh sản phẩm lỗi để được hỗ trợ nhanh nhất.]
              </p>
              <p>
                <strong>Hoàn tiền:</strong><br/>
                [Placeholder: Tiền sẽ được hoàn lại qua tài khoản ngân hàng trong vòng 5-7 ngày làm việc sau khi chúng tôi nhận lại được sản phẩm.]
              </p>
            </div>
          </section>

          {/* Need Help? */}
          <section className="bg-secondary/30 rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-4 text-primary">
              <HelpCircle className="h-8 w-8" />
            </div>
            <h3 className="font-bold text-xl mb-2">Cần hỗ trợ thêm?</h3>
            <p className="text-muted-foreground mb-6">Đội ngũ Kasemi luôn sẵn sàng giải đáp mọi thắc mắc của bạn.</p>
            <div className="flex justify-center">
              <ContactButtons />
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
