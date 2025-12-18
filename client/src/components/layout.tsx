import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X, Instagram, Facebook, Mail } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" }, // Added About
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-xs py-2 text-center font-medium tracking-wide">
        FREE SHIPPING ON ORDERS OVER 500.000₫
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <nav className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <a 
                        className={`text-lg font-medium transition-colors hover:text-primary ${
                          location === link.href ? "text-primary" : "text-foreground"
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </a>
                    </Link>
                  ))}
                  <div className="border-t pt-6 mt-2">
                    <Link href="/policy">
                       <a className="text-sm font-medium text-muted-foreground block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                         Chính sách Giao hàng & Đổi trả
                       </a>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/">
            <a className="font-heading text-2xl font-bold tracking-tight text-primary">
              Kasemi<span className="text-foreground">.</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a 
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-primary ${
                    location === link.href ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {link.label.toUpperCase()}
                </a>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative hover:bg-transparent">
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge 
                    variant="default" 
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] rounded-full bg-primary text-primary-foreground border-2 border-background"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-primary">Kasemi.</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Curating minimalist souvenirs and gifts for the modern soul. Designed with love, crafted for memories.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">All Products</a></Link></li>
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">New Arrivals</a></Link></li>
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">Best Sellers</a></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Help</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact Us</a></Link></li>
                <li><Link href="/policy"><a className="hover:text-primary transition-colors">Shipping & Returns</a></Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border/50 mt-12 pt-8 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Kasemi Store. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
