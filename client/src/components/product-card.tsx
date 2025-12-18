import { Link } from "wouter";
import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary/30 mb-4">
        <Link href={`/product/${product.id}`}>
          <a className="block w-full h-full">
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        </Link>
        {/* Assuming 'new' logic might be based on creation date or a flag not yet in schema, omitting for now or assuming false */}
        {/* If needed, we can add 'isNew' to schema later. For now, let's skip or use a date check */}
        {(new Date().getTime() - new Date(product.createdAt || 0).getTime()) < 7 * 24 * 60 * 60 * 1000 && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-primary text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            New
          </span>
        )}
        <Button
          size="icon"
          className="absolute bottom-3 right-3 rounded-full opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-lg"
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="space-y-1">
        <div className="text-xs text-muted-foreground uppercase tracking-wide">{product.category}</div>
        <Link href={`/product/${product.id}`}>
          <a className="font-heading font-semibold text-lg leading-tight block hover:text-primary transition-colors">
            {product.name}
          </a>
        </Link>
        <div className="text-sm font-medium text-foreground/80">
          {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(product.price))}
        </div>
      </div>
    </motion.div>
  );
}
