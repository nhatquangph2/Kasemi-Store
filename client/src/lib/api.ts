import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Product, Order, InsertOrder, InsertProduct, ContactSettings, InsertContactSettings } from "@shared/schema";

export const apiRequest = async (method: string, path: string, body?: any) => {
  const res = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "An error occurred" }));
    throw new Error(error.message || res.statusText);
  }

  return res.json();
};

// Products
export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ["/api/products"],
  });
}

export function useProduct(id: number) {
  return useQuery<Product>({
    queryKey: [`/api/products/${id}`],
    enabled: !!id,
  });
}

export function useProductSuggestions(id: number) {
  return useQuery<Product[]>({
    queryKey: [`/api/products/${id}/suggestions`],
    enabled: !!id,
  });
}

export function useAdminProducts() {
  return useQuery<Product[]>({
    queryKey: ["/api/admin/products"],
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (product: InsertProduct) => apiRequest("POST", "/api/admin/products", product),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...product }: Partial<InsertProduct> & { id: number }) => 
      apiRequest("PUT", `/api/admin/products/${id}`, product),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/admin/products/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}

// Orders
export function useCreateOrder() {
  return useMutation({
    mutationFn: (order: Omit<InsertOrder, "id" | "createdAt" | "updatedAt" | "publicOrderCode" | "status" | "adminNote"> & { items: { productId: number; quantity: number; unitPrice: number }[] }) => 
      apiRequest("POST", "/api/orders", order),
  });
}

export function useAdminOrders(filters?: { status?: string; search?: string; fromDate?: string; toDate?: string }) {
  const queryString = filters 
    ? "?" + new URLSearchParams(Object.entries(filters).filter(([_, v]) => v != null) as [string, string][]).toString()
    : "";
    
  return useQuery<any[]>({ // Using any[] for now as the joined structure is complex, can refine later
    queryKey: [`/api/admin/orders${queryString}`],
  });
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: number; status?: string; adminNote?: string }) => 
      apiRequest("PATCH", `/api/admin/orders/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
    },
  });
}

// Settings
export function useContactSettings() {
  return useQuery<ContactSettings>({
    queryKey: ["/api/contact-settings"],
  });
}

export function useUpdateContactSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: InsertContactSettings) => 
      apiRequest("PUT", "/api/admin/contact-settings", settings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contact-settings"] });
    },
  });
}
