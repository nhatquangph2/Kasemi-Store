import { useState } from "react";
import { mockOrders, Order, OrderStatus } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Eye, Search, Filter, Save } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "All">("All");
  const [adminNote, setAdminNote] = useState("");
  const { toast } = useToast();

  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    toast({ title: "Order Status Updated", description: `Order ${orderId} is now ${newStatus}.` });
  };

  const handleSaveNote = (orderId: string) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, adminNote: adminNote } : o));
    toast({ title: "Note Saved", description: "Internal note added successfully." });
  };

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case 'Mới': return "bg-blue-100 text-blue-700 hover:bg-blue-100";
      case 'Đã xác nhận': return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100";
      case 'Đang giao': return "bg-purple-100 text-purple-700 hover:bg-purple-100";
      case 'Hoàn tất': return "bg-green-100 text-green-700 hover:bg-green-100";
      case 'Hủy': return "bg-red-100 text-red-700 hover:bg-red-100";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const countByStatus = (status: OrderStatus) => orders.filter(o => o.status === status).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-heading text-3xl font-bold">Orders</h2>
          <p className="text-muted-foreground">Track and manage customer orders.</p>
        </div>
      </div>

      {/* Status Summary Bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(['Mới', 'Đã xác nhận', 'Đang giao', 'Hoàn tất', 'Hủy'] as OrderStatus[]).map((status) => (
          <Card key={status} className="border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-colors">
            <CardContent className="p-3 text-center">
               <div className="text-2xl font-bold text-primary">{countByStatus(status)}</div>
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
            placeholder="Search by ID or customer name..." 
            className="bg-transparent border-none focus:outline-none text-sm w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val as OrderStatus | "All")}>
          <SelectTrigger className="w-full sm:w-[180px]">
             <div className="flex items-center gap-2">
               <Filter className="h-4 w-4 text-muted-foreground" />
               <SelectValue placeholder="Filter Status" />
             </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Statuses</SelectItem>
            <SelectItem value="Mới">Mới</SelectItem>
            <SelectItem value="Đã xác nhận">Đã xác nhận</SelectItem>
            <SelectItem value="Đang giao">Đang giao</SelectItem>
            <SelectItem value="Hoàn tất">Hoàn tất</SelectItem>
            <SelectItem value="Hủy">Hủy</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border border-border rounded-xl overflow-hidden bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{order.customerName}</span>
                    <span className="text-xs text-muted-foreground">{order.phone}</span>
                  </div>
                </TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}</TableCell>
                <TableCell>
                  <Select 
                    defaultValue={order.status} 
                    onValueChange={(val) => handleStatusChange(order.id, val as OrderStatus)}
                  >
                    <SelectTrigger className={`w-[130px] h-8 text-xs border-none ${getStatusColor(order.status)}`}>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mới">Mới</SelectItem>
                      <SelectItem value="Đã xác nhận">Đã xác nhận</SelectItem>
                      <SelectItem value="Đang giao">Đang giao</SelectItem>
                      <SelectItem value="Hoàn tất">Hoàn tất</SelectItem>
                      <SelectItem value="Hủy">Hủy</SelectItem>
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
                        <DialogTitle>Order Details - {order.id}</DialogTitle>
                      </DialogHeader>
                      <div className="grid grid-cols-2 gap-6 py-4">
                         <div className="space-y-4">
                           <div>
                             <h4 className="font-semibold text-sm text-muted-foreground mb-1">Customer Info</h4>
                             <p className="font-medium">{order.customerName}</p>
                             <p className="text-sm">{order.email}</p>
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
                             <p className="text-sm">{order.date}</p>
                           </div>
                         </div>
                         
                         <div className="col-span-2 border-t border-border pt-4">
                           <h4 className="font-semibold text-sm mb-3">Order Items</h4>
                           <div className="space-y-2 max-h-[200px] overflow-y-auto">
                             {order.items.map((item, idx) => (
                               <div key={idx} className="flex justify-between items-center text-sm p-2 bg-secondary/20 rounded-lg">
                                 <div>
                                   <span className="font-medium">{item.productName}</span>
                                   <span className="text-muted-foreground ml-2">x{item.quantity}</span>
                                 </div>
                                 <div>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}</div>
                               </div>
                             ))}
                           </div>
                           <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
                             <span className="font-bold">Total Amount</span>
                             <span className="font-bold text-lg text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}</span>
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
            ))}
            {filteredOrders.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  No orders found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
