import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { Link } from "wouter";
import { ArrowRight, Leaf, Heart, Package, Star, Quote } from "lucide-react";
import heroImg from "@assets/generated_images/minimalist_hero_banner_with_souvenirs.png";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const featuredProducts = products?.filter(p => p.isActive).slice(0, 4) || [];

  const testimonials = [
    {
      name: "Mai Anh",
      role: "Verified Customer",
      content: "I'm in love with the ceramic mug I bought! It's even more beautiful in person. The packaging was so thoughtful and eco-friendly.",
      rating: 5
    },
    {
      name: "Tuan Minh",
      role: "Verified Customer",
      content: "Great quality products and fast shipping. The minimalist design fits perfectly with my home decor. Will definitely order again!",
      rating: 5
    },
    {
      name: "Lan Huong",
      role: "Verified Customer",
      content: "The scented candle smells amazing and lasts so long. Customer service was super helpful when I had a question about my order.",
      rating: 4
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Kasemi Store Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight">
            Simple things,<br/>meaningful moments.
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light max-w-xl mx-auto">
            Discover our curated collection of minimalist souvenirs and gifts that bring joy to your everyday life.
          </p>
          <div className="pt-4">
            <Link href="/shop">
              <Button size="lg" className="bg-white text-foreground hover:bg-white/90 rounded-full px-8 text-base">
                Shop Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-2xl shadow-sm">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-bold">Eco-Friendly</h3>
              <p className="text-muted-foreground text-sm">We prioritize sustainable materials and packaging for a better planet.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-2xl shadow-sm">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-bold">Handmade with Love</h3>
              <p className="text-muted-foreground text-sm">Each item is carefully selected or crafted by skilled artisans.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-2xl shadow-sm">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-bold">Secure Shipping</h3>
              <p className="text-muted-foreground text-sm">Carefully packed to ensure your treasures arrive safely.</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2">New Arrivals</h2>
            <p className="text-muted-foreground">Fresh finds just for you.</p>
          </div>
          <Link href="/shop">
            <a className="group flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              View All <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading ? (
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

      {/* Customer Feedback Section */}
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Góc Feedback Khách</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Những chia sẻ yêu thương từ khách hàng đã trải nghiệm sản phẩm tại Kasemi Store.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="border-border/50 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-8 pt-10 relative">
                  <div className="absolute top-6 left-8 text-primary/20">
                    <Quote className="h-8 w-8" />
                  </div>
                  <div className="mb-6 relative z-10">
                    <div className="flex gap-1 mb-4 text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-foreground/80 italic leading-relaxed">
                      "{testimonial.content}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-border pt-4">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-sm">{testimonial.name}</h4>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Join the Kasemi Community</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
             <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
             />
             <Button variant="secondary" className="rounded-full px-6">Subscribe</Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
