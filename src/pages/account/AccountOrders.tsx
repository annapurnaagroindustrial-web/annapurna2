import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import { Package, Loader2, Filter } from "lucide-react";

interface OrderData {
  id: string;
  items: { name: string; quantity: number; price: number; image: string }[];
  totalItems: number;
  totalPrice: number;
  status: string;
  createdAt: any;
}

const statusColors: Record<string, string> = {
  Pending: "text-yellow-600",
  Confirmed: "text-blue-600",
  Shipped: "text-purple-600",
  Delivered: "text-green-600",
  Cancelled: "text-destructive",
};

const AccountOrders = () => {
  const { user, firebaseReady } = useAuth();
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!user || !firebaseReady) {
      setLoading(false);
      return;
    }
    const fetchOrders = async () => {
      try {
        const { db } = await import("@/lib/firebase");
        const { collection, query, where, getDocs } = await import("firebase/firestore");
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid)
        );
        const snapshot = await getDocs(q);
        const results = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as OrderData[];
        // Sort client-side to avoid needing a composite index
        results.sort((a, b) => {
          const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
          const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
          return dateB.getTime() - dateA.getTime();
        });
        setOrders(results);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, firebaseReady]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "—";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const statuses = ["all", "Confirmed", "Shipped", "Delivered", "Cancelled"];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-card border border-border rounded-lg p-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">My Orders</h1>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm bg-background border border-border rounded-md px-2 py-1 text-foreground"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s === "all" ? "All Orders" : s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders */}
      {loading ? (
        <div className="bg-card border border-border rounded-lg p-12 flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading your orders...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
          <h3 className="font-semibold text-foreground mb-1">No orders found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {filter === "all" ? "You haven't placed any orders yet." : `No ${filter.toLowerCase()} orders.`}
          </p>
          <Link to="/shop" className="text-primary text-sm font-medium hover:underline">
            Start Shopping →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <div key={order.id} className="bg-card border border-border rounded-lg overflow-hidden">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-4 p-4 ${idx > 0 ? "border-t border-border" : ""}`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground text-sm line-clamp-2">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">Qty: {item.quantity}</p>
                    <p className="font-semibold text-foreground text-sm mt-1">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`inline-block w-2 h-2 rounded-full ${
                        order.status === "Delivered" ? "bg-green-500" :
                        order.status === "Shipped" ? "bg-purple-500" :
                        order.status === "Confirmed" ? "bg-blue-500" : "bg-yellow-500"
                      }`} />
                      <span className={`text-sm font-medium ${statusColors[order.status] || "text-muted-foreground"}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">on {formatDate(order.createdAt)}</p>
                  </div>
                </div>
              ))}
              <div className="bg-muted/50 px-4 py-2.5 flex items-center justify-between text-sm border-t border-border">
                <span className="text-muted-foreground">Order #{order.id.slice(-6).toUpperCase()}</span>
                <span className="font-bold text-foreground">Total: {formatPrice(order.totalPrice)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AccountOrders;
