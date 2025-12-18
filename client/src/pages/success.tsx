import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";

export default function Success() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center p-8 max-w-md animate-in zoom-in-95 duration-500">
          <div className="h-20 w-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="font-heading text-3xl font-bold mb-4">Order Placed!</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Thank you for your purchase. We have received your order and will contact you shortly to confirm delivery.
          </p>
          <div className="space-x-4">
             <Link href="/">
               <Button variant="outline" className="rounded-full">Back Home</Button>
             </Link>
             <Link href="/shop">
               <Button className="rounded-full">Continue Shopping</Button>
             </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
