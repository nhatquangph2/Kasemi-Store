import { Layout } from "@/components/layout";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useCreateOrder } from "@/lib/api";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(10, "Valid phone number required"),
  address: z.string().min(5, "Address is required"),
  paymentMethod: z.enum(["cod", "banking"]),
  customerNote: z.string().optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const createOrder = useCreateOrder();
  
  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "cod",
      customerNote: ""
    }
  });

  const onSubmit = (data: CheckoutForm) => {
    createOrder.mutate({
      customerName: data.fullName,
      email: data.email || null,
      phone: data.phone,
      address: data.address,
      paymentMethod: data.paymentMethod === "cod" ? "COD" : "Bank Transfer",
      customerNote: data.customerNote || null,
      items: items.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        unitPrice: item.price
      }))
    }, {
      onSuccess: (order) => {
        // Save order public code/details to local storage to display on success page
        localStorage.setItem('kasemi_last_order', JSON.stringify({
          ...order,
          items: items,
          total: total
        }));
        
        clearCart();
        toast({
          title: "Order Placed Successfully!",
          description: `Your order ${order.publicOrderCode} has been confirmed.`,
        });
        setLocation("/success");
      },
      onError: (error) => {
        toast({
          title: "Order Failed",
          description: error.message || "Failed to place order. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  if (items.length === 0) {
     // Redirect if empty
     setLocation("/cart");
     return null;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-heading text-3xl font-bold mb-10 text-center">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div>
            <h2 className="font-heading text-xl font-semibold mb-6">Contact Information</h2>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" {...form.register("fullName")} placeholder="Nguyen Van A" />
                    {form.formState.errors.fullName && <p className="text-destructive text-xs">{form.formState.errors.fullName.message}</p>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input id="email" {...form.register("email")} placeholder="email@example.com" />
                      {form.formState.errors.email && <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" {...form.register("phone")} placeholder="0901234567" />
                      {form.formState.errors.phone && <p className="text-destructive text-xs">{form.formState.errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Shipping Address</Label>
                    <Input id="address" {...form.register("address")} placeholder="123 Street, District 1, HCMC" />
                    {form.formState.errors.address && <p className="text-destructive text-xs">{form.formState.errors.address.message}</p>}
                  </div>

                   <div className="space-y-2">
                    <Label htmlFor="customerNote">Note (Optional)</Label>
                    <Input id="customerNote" {...form.register("customerNote")} placeholder="Any special instructions..." />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h2 className="font-heading text-xl font-semibold mb-6">Payment Method</h2>
                <RadioGroup 
                  defaultValue="cod" 
                  onValueChange={(val) => form.setValue("paymentMethod", val as "cod" | "banking")}
                  className="grid grid-cols-1 gap-4"
                >
                  <div className={`flex items-center space-x-2 border rounded-xl p-4 cursor-pointer transition-colors ${form.watch("paymentMethod") === "cod" ? "border-primary bg-primary/5" : "border-border"}`}>
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 cursor-pointer font-medium">Cash on Delivery (COD)</Label>
                  </div>
                  <div className={`flex items-center space-x-2 border rounded-xl p-4 cursor-pointer transition-colors ${form.watch("paymentMethod") === "banking" ? "border-primary bg-primary/5" : "border-border"}`}>
                    <RadioGroupItem value="banking" id="banking" />
                    <div className="flex-1 cursor-pointer">
                      <Label htmlFor="banking" className="font-medium cursor-pointer">Chuyển khoản / Quét mã QR</Label>
                      <p className="text-xs text-muted-foreground mt-1">Hỗ trợ VietQR, Momo, App Ngân hàng (Tự động nhập số tiền).</p>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <Button type="submit" size="lg" className="w-full rounded-full mt-8 h-12 text-base" disabled={createOrder.isPending}>
                {createOrder.isPending ? "Processing..." : `Place Order - ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}`}
              </Button>
            </form>
          </div>

          {/* Order Summary Preview */}
          <div className="bg-secondary/20 rounded-2xl p-8 h-fit">
            <h3 className="font-heading text-xl font-bold mb-6">Your Order</h3>
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="h-16 w-16 rounded-md bg-white overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-sm font-medium">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2">
                <span>Total</span>
                <span className="text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
