import { useState } from "react";
import { useAdminOrders, useUpdateOrder } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Eye, Search, Filter, Save } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

export function OrdersManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [adminNote, setAdminNote] = useState("");
  const { toast } = useToast();

  const { data: orders, isLoading } = useAdminOrders({ 
    status: statusFilter === "All" ? undefined : statusFilter,
    search: searchQuery || undefined
  });
  
  const updateOrder = useUpdateOrder();

  const handleStatusChange = (orderId: number, newStatus: string) => {
    updateOrder.mutate({ id: orderId, status: newStatus }, {
      onSuccess: () => toast({ title: "Order Status Updated", description: `Order status changed to ${newStatus}.` }),
      onError: () => toast({ title: "Error", description: "Failed to update order status.", variant: "destructive" })
    });
  };

  const handleSaveNote = (orderId: number) => {
    updateOrder.mutate({ id: orderId, adminNote: adminNote }, {
      onSuccess: () => toast({ title: "Note Saved", description: "Internal note added successfully." }),
      onError: () => toast({ title: "Error", description: "Failed to save note.", variant: "destructive" })
    });
  };

  const getStatusColor = (status: string) => {
    switch(status.toLowerCase()) {
      case 'mới': case 'pending': return "bg-blue-100 text-blue-700 hover:bg-blue-100";
      case 'đã xác nhận': case 'confirmed': return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100";
      case 'đang giao': case 'shipping': return "bg-purple-100 text-purple-700 hover:bg-purple-100";
      case 'hoàn tất': case 'completed': return "bg-green-100 text-green-700 hover:bg-green-100";
      case 'hủy': case 'cancelled': return "bg-red-100 text-red-700 hover:bg-red-100";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const countByStatus = (status: string) => {
    if (!orders) return 0;
    // Map simplified status check or use backend aggregation if needed
    // Here we do simple client-side count from fetched orders (assuming all fetched for stats or we fetch distinct stats API)
    // For now, let's just count from current view or mock consistent if filtering
    // Actually, backend filtering means 'orders' only has filtered ones. 
    // To get accurate counts, we'd need a separate stats API. 
    // For this simple prototype, let's just count from *visible* orders or return '-' if filtered.
    return orders.filter(o => o.status === status || (status === 'COD' && o.paymentMethod === 'COD') ).length; // Simple placeholder logic
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-heading text-3xl font-bold">Orders</h2>
          <p className="text-muted-foreground">Track and manage customer orders.</p>
        </div>
      </div>

      {/* Status Summary Bar - Note: This counts only fetched orders if filtered, ideally should be a separate query */}
      {/* For MVP, let's just show basic statuses */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {['pending', 'confirmed', 'shipping', 'completed', 'cancelled'].map((status) => (
          <Card key={status} className="border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-colors">
            <CardContent className="p-3 text-center">
               <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{status}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-lg flex-1">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search by Order Code or customer name..." 
            className="bg-transparent border-none focus:outline-none text-sm w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
             <div className="flex items-center gap-2">
               <Filter className="h-4 w-4 text-muted-foreground" />
               <SelectValue placeholder="Filter Status" />
             </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="shipping">Shipping</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border border-border rounded-xl overflow-hidden bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Order Code</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">Loading orders...</TableCell>
              </TableRow>
            ) : !orders || orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  No orders found.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.publicOrderCode}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{order.customerName}</span>
                      <span className="text-xs text-muted-foreground">{order.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell>{format(new Date(order.createdAt), 'dd/MM/yyyy')}</TableCell>
                  <TableCell>
                    {/* Calculate total from items if not stored directly on order, or assume items are joined */}
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
                      order.items?.reduce((acc: number, item: any) => acc + (Number(item.unitPrice) * item.quantity), 0) || 0
                    )}
                  </TableCell>
                  <TableCell>
                    <Select 
                      defaultValue={order.status} 
                      onValueChange={(val) => handleStatusChange(order.id, val)}
                    >
                      <SelectTrigger className={`w-[130px] h-8 text-xs border-none ${getStatusColor(order.status)}`}>
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="shipping">Shipping</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog onOpenChange={(open) => {
                      if (open) setAdminNote(order.adminNote || "");
                    }}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4 text-muted-foreground hover:text-primary" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle>Order Details - {order.publicOrderCode}</DialogTitle>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-6 py-4">
                           <div className="space-y-4">
                             <div>
                               <h4 className="font-semibold text-sm text-muted-foreground mb-1">Customer Info</h4>
                               <p className="font-medium">{order.customerName}</p>
                               <p className="text-sm">{order.email || 'No email'}</p>
                               <p className="text-sm">{order.phone}</p>
                             </div>
                             <div>
                               <h4 className="font-semibold text-sm text-muted-foreground mb-1">Payment Method</h4>
                               <p className="text-sm">{order.paymentMethod}</p>
                             </div>
                           </div>
                           <div className="space-y-4">
                             <div>
                               <h4 className="font-semibold text-sm text-muted-foreground mb-1">Shipping Address</h4>
                               <p className="text-sm">{order.address}</p>
                             </div>
                             <div>
                               <h4 className="font-semibold text-sm text-muted-foreground mb-1">Order Date</h4>
                               <p className="text-sm">{format(new Date(order.createdAt), 'PPpp')}</p>
                             </div>
                             {order.customerNote && (
                               <div>
                                 <h4 className="font-semibold text-sm text-muted-foreground mb-1">Customer Note</h4>
                                 <p className="text-sm italic">"{order.customerNote}"</p>
                               </div>
                             )}
                           </div>
                           
                           <div className="col-span-2 border-t border-border pt-4">
                             <h4 className="font-semibold text-sm mb-3">Order Items</h4>
                             <div className="space-y-2 max-h-[200px] overflow-y-auto">
                               {order.items?.map((item: any, idx: number) => (
                                 <div key={idx} className="flex justify-between items-center text-sm p-2 bg-secondary/20 rounded-lg">
                                   <div>
                                     <span className="font-medium">{item.product?.name || 'Unknown Product'}</span>
                                     <span className="text-muted-foreground ml-2">x{item.quantity}</span>
                                   </div>
                                   <div>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(item.unitPrice) * item.quantity)}</div>
                                 </div>
                               ))}
                             </div>
                             <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
                               <span className="font-bold">Total Amount</span>
                               <span className="font-bold text-lg text-primary">
                                 {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
                                   order.items?.reduce((acc: number, item: any) => acc + (Number(item.unitPrice) * item.quantity), 0) || 0
                                 )}
                               </span>
                             </div>
                           </div>

                           {/* Admin Internal Note Section */}
                           <div className="col-span-2 mt-4 bg-yellow-50/50 border border-yellow-100 p-4 rounded-xl">
                              <h4 className="font-semibold text-sm mb-2 text-yellow-800 flex items-center gap-2">
                                Internal Admin Note
                                <span className="text-[10px] font-normal bg-yellow-100 px-2 py-0.5 rounded text-yellow-700">Not visible to customer</span>
                              </h4>
                              <div className="flex gap-2">
                                <Textarea 
                                  value={adminNote}
                                  onChange={(e) => setAdminNote(e.target.value)}
                                  placeholder="Add internal notes (e.g., Called customer, Shipping code...)"
                                  className="bg-white/80 min-h-[60px] text-sm"
                                />
                                <Button size="icon" className="shrink-0" onClick={() => handleSaveNote(order.id)}>
                                  <Save className="h-4 w-4" />
                                </Button>
                              </div>
                           </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
