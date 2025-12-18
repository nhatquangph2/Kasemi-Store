import { Layout } from "@/components/layout";
import { products } from "@/lib/data";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";
import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import NotFound from "@/pages/not-found";
import { ContactButtons } from "@/components/contact-buttons";
import { ProductCard } from "@/components/product-card";

export default function ProductPage() {
  const [match, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!match) return <NotFound />;

  const product = products.find(p => p.id === parseInt(params.id));
  if (!product) return <NotFound />;

  // Suggest products: simple logic to show other products (random or same category)
  // Filtering out current product and limiting to 4
  const suggestedProducts = products
    .filter(p => p.id !== product.id)
    .sort(() => 0.5 - Math.random()) // Shuffle
    .slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Image */}
          <div className="bg-secondary/20 rounded-3xl overflow-hidden aspect-square">
             <img 
               src={product.image} 
               alt={product.name} 
               className="w-full h-full object-cover"
             />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <div className="text-sm text-primary font-medium uppercase tracking-widest">{product.category}</div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground">{product.name}</h1>
              <div className="text-2xl text-foreground/80 font-medium">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="space-y-6 pt-6 border-t border-border">
              <div className="flex items-center gap-6">
                <span className="text-sm font-medium text-foreground">Quantity</span>
                <div className="flex items-center border border-border rounded-full">
                  <button 
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary/50 rounded-full transition-colors"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center font-medium">{qty}</span>
                  <button 
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary/50 rounded-full transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 rounded-full text-base h-14"
                  onClick={() => addToCart(product, qty)}
                >
                  <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
                </Button>
              </div>
              
              <div className="pt-4">
                <p className="text-sm font-medium mb-3 text-muted-foreground">Need advice? Chat with us directly:</p>
                <ContactButtons />
              </div>
            </div>
            
            <div className="text-xs text-muted-foreground space-y-2 pt-4">
              <p>• Free shipping on orders over 500k</p>
              <p>• Secure payment via Bank Transfer or COD</p>
              <p>• 7-day return policy if damaged</p>
            </div>
          </div>
        </div>

        {/* Suggested Products (Combo/Gợi ý) */}
        <div className="border-t border-border pt-16">
          <div className="mb-10">
            <h2 className="font-heading text-3xl font-bold mb-2">Gợi ý cho bạn</h2>
            <p className="text-muted-foreground">Có thể bạn sẽ thích những món này.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {suggestedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
