import { useState, useEffect } from "react";
import { useProducts } from "@/hooks/useProducts";
import { migrateProductsToFirestore } from "@/lib/migrateProducts";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  ArrowUpRight,
  Loader2,
  Upload,
} from "lucide-react";

const statusColors: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const isLocalAdminBypass =
  import.meta.env.DEV && ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);

interface Order {
  id: string;
  userName: string;
  totalPrice: number;
  status: string;
  createdAt: any;
}

const AdminDashboard = () => {
  const { products, refetch } = useProducts();
  const [orders, setOrders] = useState<Order[]>([]);
  const [customerCount, setCustomerCount] = useState(0);
  const [loading, setLoading] = useState(!isLocalAdminBypass);
  const [migrating, setMigrating] = useState(false);
  const { toast } = useToast();

  const handleMigrate = async () => {
    setMigrating(true);
    try {
      const count = await migrateProductsToFirestore();
      await refetch();
      toast({ title: `${count} products migrated to database!` });
    } catch (e: any) {
      toast({ title: "Migration failed", description: e.message, variant: "destructive" });
    } finally {
      setMigrating(false);
    }
  };

  useEffect(() => {
    if (isLocalAdminBypass) return;
    const fetchData = async () => {
      try {
        const { db } = await import("@/lib/firebase");
        const { collection, getDocs, orderBy, query, limit } = await import("firebase/firestore");

        const [ordersSnap, custSnap] = await Promise.all([
          getDocs(query(collection(db, "orders"), orderBy("createdAt", "desc"), limit(10))),
          getDocs(collection(db, "customers")),
        ]);

        setOrders(ordersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Order[]);
        setCustomerCount(custSnap.size);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "—";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
  };

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, color: "text-blue-600 bg-blue-100" },
    { label: "Total Orders", value: orders.length, icon: ShoppingCart, color: "text-green-600 bg-green-100" },
    { label: "Customers", value: customerCount, icon: Users, color: "text-purple-600 bg-purple-100" },
    { label: "Revenue", value: formatPrice(totalRevenue), icon: TrendingUp, color: "text-orange-600 bg-orange-100" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back! Here's what's happening.</p>
        </div>
        {!isLocalAdminBypass && (
          <Button onClick={handleMigrate} disabled={migrating} variant="outline">
            {migrating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
            Upload Products to Database
          </Button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between">
              <div className={`p-2.5 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="font-semibold text-foreground">Recent Orders</h2>
        </div>
        {orders.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No orders yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium text-muted-foreground">Order ID</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Customer</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                  <th className="text-right p-3 font-medium text-muted-foreground">Total</th>
                  <th className="text-right p-3 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-3 font-medium text-foreground">#{order.id.slice(-6).toUpperCase()}</td>
                    <td className="p-3 text-foreground">{order.userName || "—"}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || "bg-muted text-muted-foreground"}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3 text-right font-semibold text-foreground">{formatPrice(order.totalPrice)}</td>
                    <td className="p-3 text-right text-muted-foreground">{formatDate(order.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
