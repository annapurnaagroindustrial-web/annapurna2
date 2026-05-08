import { useState, useEffect } from "react";
import { useProducts } from "@/hooks/useProducts";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Loader2 } from "lucide-react";

interface Order {
  id: string;
  items: { name: string; price: number; quantity: number; category?: string }[];
  totalPrice: number;
  status: string;
  createdAt: any;
}

const COLORS = ["#f97316", "#3b82f6", "#10b981", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#eab308"];

const AdminReports = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { db } = await import("@/lib/firebase");
        const { collection, getDocs } = await import("firebase/firestore");
        const snapshot = await getDocs(collection(db, "orders"));
        setOrders(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Order[]);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Monthly sales from real orders
  const monthlySales: Record<string, number> = {};
  orders.forEach((o) => {
    if (!o.createdAt) return;
    const date = o.createdAt.toDate ? o.createdAt.toDate() : new Date(o.createdAt);
    const key = date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    monthlySales[key] = (monthlySales[key] || 0) + (o.totalPrice || 0);
  });
  const monthlyData = Object.entries(monthlySales).map(([month, sales]) => ({ month, sales }));

  // Category revenue from real orders
  const categoryRevenue: Record<string, { products: number; revenue: number }> = {};
  orders.forEach((o) => {
    o.items?.forEach((item) => {
      const cat = item.category || "Other";
      if (!categoryRevenue[cat]) categoryRevenue[cat] = { products: 0, revenue: 0 };
      categoryRevenue[cat].products += item.quantity;
      categoryRevenue[cat].revenue += item.price * item.quantity;
    });
  });
  const categoryData = Object.entries(categoryRevenue)
    .map(([name, data]) => ({ name: name.length > 12 ? name.slice(0, 12) + "…" : name, ...data }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  // Top sold products
  const productSales: Record<string, { name: string; qty: number; revenue: number }> = {};
  orders.forEach((o) => {
    o.items?.forEach((item) => {
      if (!productSales[item.name]) productSales[item.name] = { name: item.name, qty: 0, revenue: 0 };
      productSales[item.name].qty += item.quantity;
      productSales[item.name].revenue += item.price * item.quantity;
    });
  });
  const topProducts = Object.values(productSales).sort((a, b) => b.revenue - a.revenue).slice(0, 10);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  // Order status summary
  const statusSummary: Record<string, number> = {};
  orders.forEach((o) => {
    statusSummary[o.status] = (statusSummary[o.status] || 0) + 1;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading reports...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground">Live sales and performance data from {orders.length} orders</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(statusSummary).map(([status, count]) => (
          <div key={status} className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{count}</p>
            <p className="text-sm text-muted-foreground">{status}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Sales */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="font-semibold text-foreground mb-4">Monthly Sales</h2>
          {monthlyData.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-10">No sales data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`} />
                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Category Distribution */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="font-semibold text-foreground mb-4">Revenue by Category</h2>
          {categoryData.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-10">No category data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} dataKey="revenue" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name }) => name}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => formatPrice(v)} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="font-semibold text-foreground">Top Selling Products</h2>
        </div>
        {topProducts.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No product sales data yet</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 font-medium text-muted-foreground">Product</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Qty Sold</th>
                <th className="text-right p-3 font-medium text-muted-foreground">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p) => (
                <tr key={p.name} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="p-3 font-medium text-foreground">{p.name}</td>
                  <td className="p-3 text-center text-muted-foreground">{p.qty}</td>
                  <td className="p-3 text-right font-semibold text-foreground">{formatPrice(p.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminReports;
