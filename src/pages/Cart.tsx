import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { slugify } from "@/lib/utils";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const { user, firebaseReady } = useAuth();
  const navigate = useNavigate();
  const [isPlacing, setIsPlacing] = useState(false);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const handlePlaceOrder = async () => {
    if (!user) {
      toast.error("Please sign in to place an order");
      navigate("/login");
      return;
    }
    if (!firebaseReady) {
      toast.error("Backend not available");
      return;
    }

    setIsPlacing(true);
    try {
      const { db } = await import("@/lib/firebase");
      const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");

      const orderItems = items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price || 0,
        quantity: item.quantity,
        image: item.product.image,
        category: item.product.category,
      }));

      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        userEmail: user.email,
        userName: user.displayName || "",
        items: orderItems,
        totalItems,
        totalPrice,
        status: "Pending",
        createdAt: serverTimestamp(),
      });

      clearCart();
      toast.success("Order placed successfully!");
      navigate("/profile");
    } catch (error: any) {
      console.error("Order error:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsPlacing(false);
    }
  };

  // WhatsApp order enquiry
  const whatsappOrderUrl = `https://wa.me/919885291682?text=${encodeURIComponent(
    `Hi! I'd like to place an order for:\n\n${items.map((item) => `• ${item.product.name} (Qty: ${item.quantity})`).join("\n")}\n\nPlease share pricing and availability details.`
  )}`;

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-20 w-20 text-muted-foreground/30 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h2>
          <p className="text-muted-foreground mb-6">Add some products to get started!</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-3 bg-secondary text-secondary-foreground font-bold rounded-lg">
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="bg-card border-b border-border">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link> / <span className="text-foreground font-medium">Shopping Cart</span>
        </div>
      </div>

      <div className="container py-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Shopping Cart ({totalItems} items)</h1>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-4 bg-card rounded-lg border border-border p-4">
                <Link to={`/product/${item.product.slug || slugify(item.product.name)}`}>
                  <img src={item.product.image} alt={item.product.name} className="w-28 h-28 object-cover rounded-md" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product.slug || slugify(item.product.name)}`}>
                    <h3 className="font-semibold text-foreground hover:text-primary transition-colors">{item.product.name}</h3>
                  </Link>
                  <p className="text-xs text-muted-foreground mt-1">{item.product.category}</p>
                  {item.product.price && (
                    <p className="text-lg font-bold text-foreground mt-2">{formatPrice(item.product.price)}</p>
                  )}
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-border rounded-md">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="px-2 py-1 hover:bg-muted transition-colors">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-3 py-1 font-medium border-x border-border text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="px-2 py-1 hover:bg-muted transition-colors">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-destructive hover:underline text-sm flex items-center gap-1">
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-card rounded-lg border border-border p-6 h-fit sticky top-40">
            <h3 className="font-bold text-foreground text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Items ({totalItems})</span>
                <span className="text-foreground">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Charges</span>
                <span className="text-accent font-medium">FREE</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-bold text-foreground text-lg">Total</span>
                <span className="font-bold text-foreground text-lg">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            {/* WhatsApp Enquiry for Cart */}
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="h-5 w-5" />
              Enquire on WhatsApp
            </a>

            <button
              onClick={handlePlaceOrder}
              disabled={isPlacing}
              className="w-full mt-3 py-3 bg-secondary text-secondary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isPlacing ? "Placing Order..." : "Place Order"}
            </button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Govt. Subsidy & Loan Facility Available
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
