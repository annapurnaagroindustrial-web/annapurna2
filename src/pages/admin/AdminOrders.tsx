import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Package, Plus } from "lucide-react";

interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  items: { name: string; quantity: number; price: number }[];
  totalItems: number;
  totalPrice: number;
  status: string;
  source?: string;
  createdAt: any;
}

const statusColors: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addingOrder, setAddingOrder] = useState(false);
  const [manualOrder, setManualOrder] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    itemName: "",
    quantity: 1,
    price: 0,
    status: "Pending",
  });
  const { toast } = useToast();

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const subscribeOrders = async () => {
      try {
        const { db } = await import("@/lib/firebase");
        const { collection, onSnapshot, orderBy, query } = await import("firebase/firestore");
        const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
        unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            setOrders(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Order[]);
            setLoading(false);
          },
          (error) => {
            console.error("Failed to subscribe orders:", error);
            setLoading(false);
          }
        );
      } catch (error) {
        console.error("Failed to start order subscription:", error);
        setLoading(false);
      }
    };

    subscribeOrders();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      const { db } = await import("@/lib/firebase");
      const { doc, updateDoc } = await import("firebase/firestore");
      await updateDoc(doc(db, "orders", orderId), { status: newStatus });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
      toast({ title: `Order updated to ${newStatus}` });
    } catch (error) {
      console.error("Failed to update order:", error);
      toast({ title: "Failed to update order", variant: "destructive" });
    }
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "—";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
  };

  const resetManualOrder = () => {
    setManualOrder({
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      itemName: "",
      quantity: 1,
      price: 0,
      status: "Pending",
    });
  };

  const handleAddWhatsappOrder = async () => {
    if (!manualOrder.customerName || !manualOrder.itemName) {
      toast({ title: "Customer name and item are required", variant: "destructive" });
      return;
    }
    if (manualOrder.quantity < 1) {
      toast({ title: "Quantity must be at least 1", variant: "destructive" });
      return;
    }
    if (manualOrder.price < 0) {
      toast({ title: "Price cannot be negative", variant: "destructive" });
      return;
    }

    setAddingOrder(true);
    try {
      const { db } = await import("@/lib/firebase");
      const { addDoc, collection, serverTimestamp } = await import("firebase/firestore");

      const totalPrice = manualOrder.quantity * manualOrder.price;
      await addDoc(collection(db, "orders"), {
        userId: "whatsapp-manual",
        userName: manualOrder.customerName,
        userEmail: manualOrder.customerEmail || "",
        userPhone: manualOrder.customerPhone || "",
        items: [
          {
            name: manualOrder.itemName,
            quantity: manualOrder.quantity,
            price: manualOrder.price,
          },
        ],
        totalItems: manualOrder.quantity,
        totalPrice,
        status: manualOrder.status,
        source: "WhatsApp",
        createdAt: serverTimestamp(),
      });

      toast({ title: "WhatsApp order added successfully" });
      setAddDialogOpen(false);
      resetManualOrder();
    } catch (error) {
      console.error("Failed to add WhatsApp order:", error);
      toast({ title: "Failed to add WhatsApp order", variant: "destructive" });
    } finally {
      setAddingOrder(false);
    }
  };

  const filtered = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading orders...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Orders</h1>
          <p className="text-sm text-muted-foreground">{orders.length} total orders</p>
        </div>
        <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-2">
          <Dialog
            open={addDialogOpen}
            onOpenChange={(open) => {
              setAddDialogOpen(open);
              if (!open) resetManualOrder();
            }}
          >
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Add WhatsApp Order
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add WhatsApp Order</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Customer Name *</Label>
                  <Input
                    value={manualOrder.customerName}
                    onChange={(e) => setManualOrder((prev) => ({ ...prev, customerName: e.target.value }))}
                    placeholder="Enter customer name"
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={manualOrder.customerEmail}
                    onChange={(e) => setManualOrder((prev) => ({ ...prev, customerEmail: e.target.value }))}
                    placeholder="Enter customer email (optional)"
                  />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input
                    value={manualOrder.customerPhone}
                    onChange={(e) => setManualOrder((prev) => ({ ...prev, customerPhone: e.target.value }))}
                    placeholder="Enter WhatsApp number"
                  />
                </div>
                <div>
                  <Label>Product/Item *</Label>
                  <Input
                    value={manualOrder.itemName}
                    onChange={(e) => setManualOrder((prev) => ({ ...prev, itemName: e.target.value }))}
                    placeholder="Product name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      min={1}
                      value={manualOrder.quantity}
                      onChange={(e) =>
                        setManualOrder((prev) => ({ ...prev, quantity: Math.max(1, Number(e.target.value) || 1) }))
                      }
                    />
                  </div>
                  <div>
                    <Label>Price (INR)</Label>
                    <Input
                      type="number"
                      min={0}
                      value={manualOrder.price}
                      onChange={(e) =>
                        setManualOrder((prev) => ({ ...prev, price: Math.max(0, Number(e.target.value) || 0) }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <Label>Status</Label>
                  <Select
                    value={manualOrder.status}
                    onValueChange={(value) => setManualOrder((prev) => ({ ...prev, status: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Confirmed">Confirmed</SelectItem>
                      <SelectItem value="Shipped">Shipped</SelectItem>
                      <SelectItem value="Delivered">Delivered</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddWhatsappOrder} disabled={addingOrder} className="w-full">
                  {addingOrder && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Save WhatsApp Order
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="Shipped">Shipped</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-12 text-center">
          <Package className="h-12 w-12 mx-auto mb-3 text-muted-foreground/30" />
          <p className="text-muted-foreground">No orders found</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium text-muted-foreground">Order</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Customer</th>
                  <th className="text-center p-3 font-medium text-muted-foreground hidden md:table-cell">Items</th>
                  <th className="text-right p-3 font-medium text-muted-foreground">Total</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Status</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Update</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-3">
                      <p className="font-medium text-foreground">#{order.id.slice(-6).toUpperCase()}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                    </td>
                    <td className="p-3">
                      <p className="text-foreground">{order.userName || "—"}</p>
                      <p className="text-xs text-muted-foreground">{order.userEmail || order.userPhone || "—"}</p>
                      {order.source && (
                        <p className="text-[10px] mt-1 text-primary font-medium uppercase tracking-wide">{order.source}</p>
                      )}
                    </td>
                    <td className="p-3 text-center text-muted-foreground hidden md:table-cell">{order.totalItems}</td>
                    <td className="p-3 text-right font-semibold text-foreground">{formatPrice(order.totalPrice)}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || "bg-muted text-muted-foreground"}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <Select value={order.status} onValueChange={(v) => updateStatus(order.id, v)}>
                        <SelectTrigger className="h-8 text-xs w-28">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Confirmed">Confirmed</SelectItem>
                          <SelectItem value="Shipped">Shipped</SelectItem>
                          <SelectItem value="Delivered">Delivered</SelectItem>
                          <SelectItem value="Cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
