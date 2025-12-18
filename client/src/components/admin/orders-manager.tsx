import { useState } from "react";
import { mockOrders, Order, OrderStatus } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Eye, Search, Filter } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { toast } = useToast();

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    toast({ title: "Order Status Updated", description: `Order ${orderId} is now ${newStatus}.` });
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

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-heading text-3xl font-bold">Orders</h2>
          <p className="text-muted-foreground">Track and manage customer orders.</p>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-lg max-w-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search orders..." 
          className="bg-transparent border-none focus:outline-none text-sm w-full"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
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
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)}>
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
                      </div>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
