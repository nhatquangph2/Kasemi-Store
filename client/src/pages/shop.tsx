import { Layout } from "@/components/layout";
import { useProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

// Should come from API or just hardcoded common ones
const categories = ["All", "Home", "Stationery", "Accessories"];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: products, isLoading } = useProducts();

  const filteredProducts = products 
    ? (activeCategory === "All" 
        ? products.filter(p => p.isActive)
        : products.filter(p => p.isActive && p.category === activeCategory))
    : [];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-heading text-4xl font-bold mb-4">Shop All</h1>
          <p className="text-muted-foreground">Browse our complete collection of carefully curated items.</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              onClick={() => setActiveCategory(cat)}
              className="rounded-full min-w-[100px]"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {isLoading ? (
            Array(8).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-[300px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
        
        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No products found in this category.
          </div>
        )}
      </div>
    </Layout>
  );
}
