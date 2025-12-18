import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X, Instagram, Facebook, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useSettings } from "@/components/settings-provider";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { zaloLink, telegramLink } = useSettings();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  // Determine preferred contact link for floating button
  const preferredContactLink = zaloLink || telegramLink;
  const contactIcon = zaloLink ? "Z" : <MessageCircle className="h-5 w-5" />;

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
      <main className="flex-1 w-full relative">
        {children}
      </main>
      
      {/* Floating Chat Button (Mobile Only) */}
      {preferredContactLink && (
        <a 
          href={preferredContactLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="md:hidden fixed bottom-6 right-4 z-40 shadow-lg animate-in slide-in-from-bottom-10 fade-in duration-700"
        >
          <Button className="rounded-full h-12 px-4 bg-primary text-primary-foreground shadow-xl border-2 border-white">
            <span className="mr-2 font-bold">{zaloLink ? "Z" : <MessageCircle className="h-4 w-4" />}</span>
            Chat với Shop
          </Button>
        </a>
      )}

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Link href="/">
                <a className="font-heading text-2xl font-bold text-primary block mb-2">Kasemi.</a>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Kasemi Store - Nơi lưu giữ những khoảnh khắc đẹp qua từng món quà nhỏ. Tối giản, tinh tế và đầy ý nghĩa.
              </p>
              
              <div className="pt-2 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>123 Creative Street, District 1, HCMC</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>090 123 4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>hello@kasemistore.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-foreground">Sản Phẩm</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">Tất cả sản phẩm</a></Link></li>
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">Hàng mới về</a></Link></li>
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">Bán chạy nhất</a></Link></li>
                <li><Link href="/shop"><a className="hover:text-primary transition-colors">Bộ quà tặng</a></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-foreground">Hỗ Trợ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/contact"><a className="hover:text-primary transition-colors">Liên hệ</a></Link></li>
                <li><Link href="/policy"><a className="hover:text-primary transition-colors">Chính sách Giao hàng</a></Link></li>
                <li><Link href="/policy"><a className="hover:text-primary transition-colors">Chính sách Đổi trả</a></Link></li>
                <li><Link href="/about"><a className="hover:text-primary transition-colors">Về Kasemi</a></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-foreground">Kết nối</h4>
              <div className="flex gap-4 mb-6">
                <a href="#" className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
              <div className="text-sm text-muted-foreground">
                <p>Đăng ký nhận tin để không bỏ lỡ ưu đãi mới nhất.</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border/50 mt-12 pt-8 text-center text-xs text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Kasemi Store. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
