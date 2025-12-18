import { Layout } from "@/components/layout";
import aboutHeroImg from "@assets/generated_images/minimalist_workspace_with_stationery.png";

export default function About() {
  return (
    <Layout>
      <div className="w-full">
        {/* Hero Section */}
        <div className="relative h-[40vh] w-full overflow-hidden">
          <img 
            src={aboutHeroImg} 
            alt="About Kasemi Store" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <h1 className="font-heading text-5xl font-bold text-white tracking-tight">Giới thiệu Kasemi</h1>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 max-w-3xl">
          <div className="space-y-12">
            {/* Story Section */}
            <section className="space-y-6 text-center">
              <h2 className="font-heading text-3xl font-bold text-primary">Câu chuyện của chúng tôi</h2>
              <div className="w-16 h-1 bg-primary/20 mx-auto rounded-full"></div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                [Placeholder: Kasemi Store bắt đầu từ niềm đam mê với những điều nhỏ bé nhưng tinh tế. Chúng tôi tin rằng mỗi món quà, mỗi vật dụng hàng ngày đều mang một câu chuyện riêng. Hãy điền câu chuyện thương hiệu của bạn vào đây...]
              </p>
            </section>

            {/* Mission Section */}
            <section className="bg-secondary/30 rounded-3xl p-10 space-y-6">
              <h2 className="font-heading text-2xl font-bold text-center">Sứ mệnh</h2>
              <p className="text-center text-muted-foreground leading-relaxed">
                [Placeholder: Mang đến niềm vui qua những sản phẩm thủ công, tối giản và thân thiện với môi trường. Chúng tôi cam kết chất lượng và sự hài lòng của khách hàng là ưu tiên hàng đầu.]
              </p>
            </section>

            {/* Values Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              <div className="text-center space-y-3">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary font-bold text-xl">1</div>
                <h3 className="font-bold">Tối giản</h3>
                <p className="text-sm text-muted-foreground">Vẻ đẹp đến từ sự đơn giản.</p>
              </div>
              <div className="text-center space-y-3">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary font-bold text-xl">2</div>
                <h3 className="font-bold">Chất lượng</h3>
                <p className="text-sm text-muted-foreground">Chăm chút từng chi tiết nhỏ.</p>
              </div>
              <div className="text-center space-y-3">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary font-bold text-xl">3</div>
                <h3 className="font-bold">Tận tâm</h3>
                <p className="text-sm text-muted-foreground">Phục vụ khách hàng bằng cả trái tim.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
