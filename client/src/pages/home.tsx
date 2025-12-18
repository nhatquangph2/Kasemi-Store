import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star, TrendingUp } from "lucide-react";
import { useProducts, useContactSettings } from "@/lib/api"; // Import useContactSettings
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: products, isLoading: loadingProducts } = useProducts();
  const { data: settings, isLoading: loadingSettings } = useContactSettings(); // Lấy dữ liệu giao diện

  // Lấy 4 sản phẩm mới nhất
  const featuredProducts = products?.filter(p => p.isActive).slice(0, 4) || [];

  return (
    <Layout>
      {/* 1. ANNOUNCEMENT BAR (Thông báo chạy) */}
      {settings?.announcementActive && settings?.announcementText && (
        <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium animate-in slide-in-from-top-2">
          {settings.announcementText}
        </div>
      )}

      {/* 2. DYNAMIC HERO SECTION (Banner động) */}
      <section className="relative bg-secondary/20 overflow-hidden">
        <div className="container mx-auto px-4 py-20 lg:py-32 flex flex-col items-center text-center relative z-10">

          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight animate-in fade-in zoom-in duration-700">
            {settings?.bannerTitle || "Kasemi Store"} {/* Tiêu đề động */}
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            {settings?.bannerDescription || "Khám phá bộ sưu tập văn phòng phẩm và quà tặng độc đáo, giúp không gian làm việc của bạn thêm phần cảm hứng."}
          </p>

          <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <Link href="/shop">
              <Button size="lg" className="rounded-full text-lg h-14 px-8 shadow-lg hover:shadow-xl transition-all">
                Mua Sắm Ngay <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Background Image từ Admin */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
           {/* Nếu Admin chưa set ảnh thì dùng ảnh mặc định */}
           <img
              src={settings?.bannerUrl || "https://images.unsplash.com/photo-1513542788037-42c209f3451b?q=80&w=2000&auto=format&fit=crop"}
              alt="Hero Background"
              className="w-full h-full object-cover"
           />
           {/* Lớp phủ gradient để chữ dễ đọc hơn */}
           <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>
      </section>

      {/* Featured Section giữ nguyên */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-heading text-3xl font-bold mb-2 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" /> Sản Phẩm Nổi Bật
            </h2>
            <p className="text-muted-foreground">Những món đồ được yêu thích nhất tuần qua.</p>
          </div>
          <Link href="/shop">
            <Button variant="ghost" className="gap-2">Xem tất cả <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {loadingProducts ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-[300px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))
          ) : (
            featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>
    </Layout>
  );
}
