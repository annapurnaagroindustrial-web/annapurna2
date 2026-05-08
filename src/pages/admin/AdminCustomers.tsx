import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search, Loader2, Users } from "lucide-react";

interface Customer {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  lastLogin: any;
  orderCount: number;
  totalSpent: number;
}

const AdminCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const { db } = await import("@/lib/firebase");
        const { collection, getDocs } = await import("firebase/firestore");

        // Fetch customers
        const custSnap = await getDocs(collection(db, "customers"));
        const custMap: Record<string, Customer> = {};
        custSnap.docs.forEach((doc) => {
          const d = doc.data();
          custMap[doc.id] = {
            id: doc.id,
            uid: d.uid || doc.id,
            email: d.email || "",
            displayName: d.displayName || "Unknown",
            photoURL: d.photoURL || "",
            lastLogin: d.lastLogin,
            orderCount: 0,
            totalSpent: 0,
          };
        });

        // Fetch orders to compute stats per customer
        const ordersSnap = await getDocs(collection(db, "orders"));
        ordersSnap.docs.forEach((doc) => {
          const d = doc.data();
          const userId = d.userId;
          if (custMap[userId]) {
            custMap[userId].orderCount += 1;
            custMap[userId].totalSpent += d.totalPrice || 0;
          } else {
            // Customer placed order but profile not saved yet
            custMap[userId] = {
              id: userId,
              uid: userId,
              email: d.userEmail || "",
              displayName: d.userName || "Unknown",
              photoURL: "",
              lastLogin: null,
              orderCount: 1,
              totalSpent: d.totalPrice || 0,
            };
          }
        });

        setCustomers(Object.values(custMap));
      } catch (error) {
        console.error("Failed to fetch customers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "—";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
  };

  const filtered = customers.filter((c) =>
    c.displayName.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading customers...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Customers</h1>
        <p className="text-sm text-muted-foreground">{customers.length} registered customers</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-12 text-center">
          <Users className="h-12 w-12 mx-auto mb-3 text-muted-foreground/30" />
          <p className="text-muted-foreground">No customers found</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium text-muted-foreground">Customer</th>
                  <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Email</th>
                  <th className="text-center p-3 font-medium text-muted-foreground">Orders</th>
                  <th className="text-right p-3 font-medium text-muted-foreground">Total Spent</th>
                  <th className="text-right p-3 font-medium text-muted-foreground hidden lg:table-cell">Last Login</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        {c.photoURL ? (
                          <img src={c.photoURL} alt="" className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                            {c.displayName.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-foreground">{c.displayName}</p>
                          <p className="text-xs text-muted-foreground md:hidden">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-muted-foreground hidden md:table-cell">{c.email}</td>
                    <td className="p-3 text-center text-foreground">{c.orderCount}</td>
                    <td className="p-3 text-right font-semibold text-foreground">{formatPrice(c.totalSpent)}</td>
                    <td className="p-3 text-right text-muted-foreground hidden lg:table-cell">{formatDate(c.lastLogin)}</td>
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

export default AdminCustomers;
