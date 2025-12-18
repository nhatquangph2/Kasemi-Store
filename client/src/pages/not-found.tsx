import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center p-8 max-w-md">
          <div className="h-20 w-20 bg-secondary/30 text-muted-foreground rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="h-10 w-10" />
          </div>
          <h1 className="font-heading text-4xl font-bold mb-4">404</h1>
          <h2 className="text-xl font-medium mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button className="rounded-full px-8">Return Home</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
