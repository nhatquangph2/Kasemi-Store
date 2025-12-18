import { useState, useRef } from "react";
import { Product } from "@shared/schema";
import { useAdminProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, Search, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ProductsManager() {
  const { data: products, isLoading } = useAdminProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Filter products
  const filteredProducts = products?.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // Form handling
  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Use the preview image (base64 from file) or fallback to the URL input if provided, 
    // or keep existing image if editing
    const imageToSave = previewImage || (formData.get('image_url') as string) || editingProduct?.imageUrl || "https://placehold.co/400";

    const productData = {
      name: formData.get('name') as string,
      price: formData.get('price') as string, // keep as string for decimal/numeric input handling
      category: formData.get('category') as string,
      stock: Number(formData.get('stock')),
      description: formData.get('description') as string,
      imageUrl: imageToSave,
      isActive: true
    };

    if (editingProduct) {
      // Update
      updateProduct.mutate({ id: editingProduct.id, ...productData }, {
        onSuccess: () => {
          toast({ title: "Product Updated", description: `${productData.name} has been updated.` });
          setIsDialogOpen(false);
          setEditingProduct(null);
          setPreviewImage(null);
        },
        onError: () => toast({ title: "Error", description: "Failed to update product", variant: "destructive" })
      });
    } else {
      // Create
      createProduct.mutate(productData, {
        onSuccess: () => {
          toast({ title: "Product Created", description: `${productData.name} has been added.` });
          setIsDialogOpen(false);
          setEditingProduct(null);
          setPreviewImage(null);
        },
        onError: () => toast({ title: "Error", description: "Failed to create product", variant: "destructive" })
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to deactivate this product?")) {
      deleteProduct.mutate(id, {
        onSuccess: () => toast({ title: "Product Deactivated", description: "Product has been hidden from store." }),
        onError: () => toast({ title: "Error", description: "Failed to deactivate product", variant: "destructive" })
      });
    }
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setPreviewImage(product.imageUrl);
    setIsDialogOpen(true);
  };

  const openCreate = () => {
    setEditingProduct(null);
    setPreviewImage(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-heading text-3xl font-bold">Products</h2>
          <p className="text-muted-foreground">Manage your inventory and product details.</p>
        </div>
        <Button onClick={openCreate} className="rounded-full">
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <div className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-lg max-w-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search products..." 
          className="bg-transparent border-none focus:outline-none text-sm w-full"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="border border-border rounded-xl overflow-hidden bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">Loading products...</TableCell>
              </TableRow>
            ) : filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  No products found.
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow key={product.id} className={!product.isActive ? "opacity-50 bg-muted/20" : ""}>
                  <TableCell>
                    <div className="h-12 w-12 rounded-md bg-secondary/30 overflow-hidden">
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {product.name}
                    {!product.isActive && <span className="ml-2 text-[10px] bg-red-100 text-red-600 px-1 rounded">Inactive</span>}
                  </TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(product.price))}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(product)}>
                        <Pencil className="h-4 w-4 text-muted-foreground hover:text-primary" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
                        <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" name="name" defaultValue={editingProduct?.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (VND)</Label>
                <Input id="price" name="price" type="number" defaultValue={editingProduct?.price} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Stock</Label>
                <Input id="stock" name="stock" type="number" defaultValue={editingProduct?.stock || 0} required />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={editingProduct?.category} required placeholder="e.g. Home, Stationery" />
              </div>
              
              <div className="space-y-2 col-span-2">
                <Label>Product Image</Label>
                
                {/* Drag and Drop Area */}
                <div 
                  className={`
                    border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer
                    ${previewImage ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-secondary/50'}
                  `}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileSelect} 
                  />
                  
                  {previewImage ? (
                    <div className="relative group">
                      <img 
                        src={previewImage} 
                        alt="Preview" 
                        className="h-40 mx-auto object-contain rounded-md shadow-sm" 
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                        <span className="text-white text-sm font-medium">Click to change</span>
                      </div>
                      <Button 
                        type="button"
                        variant="destructive" 
                        size="icon" 
                        className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewImage(null);
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-4">
                      <div className="h-10 w-10 bg-secondary rounded-full flex items-center justify-center text-muted-foreground">
                        <Upload className="h-5 w-5" />
                      </div>
                      <div className="text-sm font-medium text-foreground">
                        Kéo thả hình vào đây hoặc bấm để chọn file
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Supports: JPG, PNG, WEBP
                      </p>
                    </div>
                  )}
                </div>

                {/* Optional URL Fallback */}
                <div className="pt-2">
                  <div className="text-xs text-muted-foreground mb-1">Or paste a direct image link (optional)</div>
                  <Input 
                    id="image_url" 
                    name="image_url" 
                    defaultValue={editingProduct?.imageUrl?.startsWith('http') ? editingProduct.imageUrl : ''} 
                    placeholder="https://..." 
                  />
                </div>
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" defaultValue={editingProduct?.description || ''} rows={3} />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={createProduct.isPending || updateProduct.isPending}>
                {createProduct.isPending || updateProduct.isPending ? "Saving..." : (editingProduct ? "Save Changes" : "Create Product")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
